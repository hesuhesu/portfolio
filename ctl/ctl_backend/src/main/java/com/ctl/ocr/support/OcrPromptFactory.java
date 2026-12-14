package com.ctl.ocr.support;

import com.ctl.common.entity.enums.OcrColumnDataType;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

@Component
public class OcrPromptFactory {

    public String build(ShippingDocumentType documentType, OcrTemplateContext templateContext) {
        OcrTemplateContext context = templateContext != null ? templateContext : new OcrTemplateContext(List.of());
        boolean hasTemplateColumns = !context.columnHints().isEmpty();
        Set<String> templateJsonKeys = context.columnHints().stream()
                .map(OcrColumnPromptHint::jsonKey)
                .collect(Collectors.toSet());

        return buildRoleSection(documentType)
                + buildTemplateFieldsSection(hasTemplateColumns, context)
                + buildStandardFieldsSection(documentType, templateJsonKeys, hasTemplateColumns, context)
                + buildPageClassificationSection(documentType)
                + buildCommercialInvoiceRulesSection(documentType, templateJsonKeys)
                + buildPackingListRulesSection(documentType, templateJsonKeys, context)
                + buildOutputJsonSection(documentType, templateJsonKeys)
                + buildNumericInterpretationRulesSection(documentType)
                + buildGeneralRulesSection(documentType, templateJsonKeys);
    }

    public String buildTranscriptionPrompt(ShippingDocumentType documentType) {
        return """
                You are an OCR verification engine.

                Your job is NOT to understand the document.

                Your job is to verify that EVERY visible character has been transcribed.

                Missing text is considered a critical failure.

                Do not prioritize important text over small text.

                Every visible character has equal importance.

                Task: transcribe all visible text from the %s document images as plain page-wise text.

                Requirements:
                - Process all pages in order.
                - Preserve original reading order and line breaks as much as possible.
                - Include header/footer, small text, and edge text.
                - When you encounter a row containing a label,
                  do not continue to the next row
                  until you have scanned from the left edge to the right edge of that same row.
                - If a label and its value are on the same horizontal row in the image,
                  output them on ONE line in left-to-right order (label, then value).
                  Do NOT put the value on a separate line above or below the label.
                - Do NOT reassign a value from one label row to another label row.
                  * Example: if "Purchase Order No:" has "Multiple" on its row, that value belongs to Purchase Order — not to "Delivery No.".
                - Do NOT summarize, classify, extract fields, or generate JSON/Markdown.
                - Do NOT convert tables into markdown tables.
                - Do NOT infer, normalize, correct, format, or "clean up" any text.
                - Do NOT append units, suffixes, or labels that are not visibly printed next to the value.
                  * Example: if weight is "386" in one cell and "KG" is a column header or separate cell, output them separately — never output "386 KG" unless printed together.
                  * Do NOT add KG, LB, EA, SET, PALLET, or any unit from column headers, table context, or your own knowledge.
                - Do NOT add commas, decimal places, currency symbols, or spacing that are not visible in the source.
                - Do NOT expand abbreviations or complete partial words.
                - Never guess missing values for labels (e.g., Delivery No., PO Date, Sales Order No.).
                - Never pair a label with a value unless both are visibly on the same row.
                - Keep separate lines separate; do not merge by meaning.
                - Do NOT move text to another area; keep output order close to source layout.
                - Preserve original tokens exactly (case, punctuation, slashes, dots, hyphens, spaces where visible).
                - Transcribe only what you can see; never improve, complete, or standardize the text.
                - If uncertain, output the visible fragment as-is; use [unclear] only for unreadable fragments.
                %s
                Output format (strict):
                [PAGE 1]
                <plain text for page 1>

                [PAGE 2]
                <plain text for page 2>

                ...

                Return plain text only.
                """.formatted(resolveDocumentLabel(documentType), buildTranscriptionSupplement(documentType));
    }

    private String buildTranscriptionSupplement(ShippingDocumentType documentType) {
        if (documentType != ShippingDocumentType.PL && documentType != ShippingDocumentType.IP) {
            return "\n";
        }

        return """

                Packing List header block (when present):
                - In multi-column headers, read each horizontal row completely before moving down.
                - For "Delivery No." / "Delivery NO." row: the value on the RIGHT of that same row
                  (e.g. 815864458) must appear on the SAME output line as the label.
                - A large number printed above the label block (e.g. below "Packing list - 4000")
                  may repeat the delivery number — if so, transcribe it where it appears AND
                  still transcribe the Delivery No. row with its on-row value; do not swap or drop either.
                - "Multiple", "N/A", or text on the Purchase Order / Sales Order row belongs only to that row.
                """;
    }

    public String buildFromTranscribedText(
            ShippingDocumentType documentType,
            OcrTemplateContext templateContext,
            String transcribedText
    ) {
        String extractionPrompt = build(documentType, templateContext);
        String missingSectionRule = documentType == ShippingDocumentType.IP
                ? """
                For _IP documents, ALWAYS include top-level "packingList":
                array of { invoiceNo, pieces } (one object per Delivery No.) when PL exists,
                single object is also allowed, otherwise null.
                Never omit the packingList key.
                """
                : "If a section is missing, omit the key or use null — never explain outside JSON.\n";

        return extractionPrompt + """
                
                Source OCR text:
                ---
                %s
                ---
                
                Use source OCR text as primary evidence.
                Perform field extraction only.
                For text fields, copy values verbatim from source OCR text.
                For numeric fields, output normalized decimal strings in standard jsonKeys only (section 8).
                Use Exporter/Shipper country from source OCR text as the primary regional format hint (section 8).
                Never output *Normalized keys or duplicate numeric values under alternate key names.
                Do NOT append units to numeric or text field values.
                Return valid JSON only (RFC 8259).
                Do NOT include comments (// or /* */), trailing notes, or markdown code fences.
                %s
                """.formatted(transcribedText == null ? "" : transcribedText, missingSectionRule.trim());
    }

    private String buildRoleSection(ShippingDocumentType documentType) {
        return """
                1. Role
                - Extract structured data from the %s document.
                - Return exactly one JSON object.
                
                """.formatted(resolveDocumentLabel(documentType));
    }

    private String buildTemplateFieldsSection(boolean hasTemplateColumns, OcrTemplateContext templateContext) {
        StringBuilder section = new StringBuilder("""
                2. Template fields
                - Use jsonKey in the response (mapped from column_name).
                - Locate fields by `name`; use `notes` only as location hints.
                - `type` (TEXT, DATE, CODE, PRICE) is for locating the value only.
                - TEXT/DATE/CODE: copy the exact printed substring from source OCR text.
                - PRICE: output normalized decimal in jsonKey per section 8 (dot decimal, no thousand separators).
                - Do NOT append units based on type.
                """);

        if (hasTemplateColumns) {
            section.append("""
                - Template fields OVERRIDE default standard-field descriptions and default extraction steps for the same jsonKey.
                - Match the visible label `name` in source OCR text; extract the associated value per `notes`.
                - When the same jsonKey appears with (INV) and (PL), each hint applies only to its `appliesTo` section; they do not override each other globally.
                - Do NOT apply default Delivery No./PIECES rules to keys defined in this template.
                """);
        }

        section.append("\n");

        if (!hasTemplateColumns) {
            section.append("- No template fields provided.\n\n");
            return section.toString();
        }

        section.append("Template field definitions:\n");
        section.append(buildTemplateAppendix(templateContext));
        section.append('\n');
        return section.toString();
    }

    private String buildTemplateAppendix(OcrTemplateContext templateContext) {
        StringBuilder appendix = new StringBuilder();

        int index = 1;
        for (OcrColumnPromptHint hint : templateContext.columnHints()) {
            appendix.append(index++).append(". jsonKey: ").append(hint.jsonKey())
                    .append(" | column_name: ").append(hint.columnName()).append('\n')
                    .append("   name: ").append(formatTemplateHintName(hint)).append('\n')
                    .append("   type: ").append(formatType(hint.type())).append('\n');
            if (StringUtils.hasText(hint.templateSource())) {
                appendix.append("   appliesTo: ").append(resolveAppliesTo(hint)).append('\n');
            }
            if (StringUtils.hasText(hint.notes())) {
                appendix.append("   notes: ").append(hint.notes().trim()).append('\n');
            }
            appendix.append('\n');
        }

        return appendix.toString();
    }

    private String buildStandardFieldsSection(
            ShippingDocumentType documentType,
            Set<String> templateJsonKeys,
            boolean hasTemplateColumns,
            OcrTemplateContext templateContext
    ) {
        String templateRule = hasTemplateColumns
                ? "- For template-defined keys, template guidance has priority.\n"
                : "- No template overrides: auto-detect all standard keys.\n";

        return """
                3. Standard fields
                - Your JSON response MUST include all standard keys for this document type.
                %s- For keys not covered by template fields, detect from document content.
                - Use null when a field cannot be found.
                
                Standard keys:
                %s
                
                """.formatted(templateRule, buildStandardKeyCatalog(documentType, templateJsonKeys, templateContext));
    }

    private String buildPageClassificationSection(ShippingDocumentType documentType) {
        if (documentType == ShippingDocumentType.IP) {
            return """
                    4. Page classification
                    - Scan all pages in order.
                    - Classify by page header:
                      * COMMERCIAL INVOICE -> Invoice section
                      * Packing List / PACKING LIST -> Packing List section
                    - Never mix sections:
                      * Packing List data must not be placed in invoices[].
                      * Invoice line items must not be extracted from Packing List pages.
                    
                    """;
        }
        if (documentType == ShippingDocumentType.INV) {
            return """
                    4. Page classification
                    - Extract only COMMERCIAL INVOICE pages/sections.
                    - If a page header says Packing List / PACKING LIST, skip it for invoice extraction.
                    
                    """;
        }
        if (documentType == ShippingDocumentType.PL) {
            return """
                    4. Page classification
                    - Extract only Packing List / PACKING LIST pages/sections.
                    - If a page header says COMMERCIAL INVOICE, ignore invoice tables on that page.
                    
                    """;
        }
        return """
                4. Page classification
                - Identify target fields by document header and section labels.
                
                """;
    }

    private String buildCommercialInvoiceRulesSection(ShippingDocumentType documentType, Set<String> templateJsonKeys) {
        if (documentType != ShippingDocumentType.INV && documentType != ShippingDocumentType.IP) {
            return """
                    5. Commercial Invoice extraction rules
                    - Not applicable for this document type.
                    
                    """;
        }

        return """
                5. Commercial Invoice extraction rules
                - Group by invoiceNo; do not flatten all invoice data into one list.
                - Invoice-level keys: invoiceNo, invoiceTotal, exporter, consignee.
                - lines[] must include line-item keys (materialNo, quantity, uom, coo, unitPrice, extendedPrice, hsCode, lineNo).
                - lineNo: when an ITEM / Item / Line column exists (10, 20, 30, ...), ALWAYS extract it into lineNo.
                  Do not omit lineNo and do not put ITEM values into materialNo.
                - Numeric invoice/line keys must use normalized decimal strings (section 8).
                - Reconcile quantity with unitPrice and extendedPrice on each line (section 8).
                - Extract exporter company name first, then use the full Exporter block in source OCR text
                  (address, city, country) as the regional number-format hint for that invoice group (section 8).
                - Do not repeat invoice header keys inside each line unless source only provides them per-line.
                - exporter: first-line company name only (exclude address lines).
                - consignee (CRITICAL — overseas trading partner / 해외거래처):
                  * Locate the TOP-LEFT area of the invoice page.
                  * Find the printed token "Sdn" / "Sdn." / "SDN" / "Sdn. Bhd." (Malaysian company suffix).
                  * Extract the company name that sits IMMEDIATELY TO THE LEFT of that "Sdn..." text.
                  * Use first-line company name only (exclude address lines and the "Sdn..." suffix itself).
                  * Do NOT use Exporter / Shipper blocks elsewhere on the page for consignee.
                  * Typical values include "Lam Research International" / "LRI" variants when printed there.
                - Process all pages and preserve distinct invoiceNo values.
                - NEVER combine multiple invoice numbers into one value.
                
                materialNo extraction (CRITICAL — line identity):
                - Prefer a dedicated Part No / Material No / PN column when it exists.
                - Common layout (Lam / similar commercial invoices): there is NO separate Material column.
                  The table header is "MATERIAL DESCRIPTION" (or "Description"). Each line cell is multi-line:
                    1) FIRST line = materialNo (part number token) — REQUIRED, must not be null when present
                    2) following line(s) = text description (e.g. RING,TC,IRISCELL) — NOT materialNo
                    3) optional ECCN / License / Valid lines — NOT materialNo
                  Example cell:
                    17-368366-00
                    RING,TC,IRISCELL
                    ECCN: EAR99 / License: NLR / Valid: ...
                  -> materialNo MUST be "17-368366-00" (never null, never the description, never ECCN text).
                - "ITEM" / "Item" / "Line" column values (10, 20, 30, ...) MUST be written to lineNo when present.
                  They are lineNo only — NEVER use them as materialNo.
                - Do NOT merge digits from QUANTITY / UNIT PRICE / H.T.S. / EXTENDED PRICE into materialNo.
                - Copy the part-number token EXACTLY as printed: preserve every hyphen "-" and letter "R"
                  (or other letters) in the exact positions shown. Do NOT reformat, regroup, strip, or invent separators.
                  Typical shapes: "853-040482R615", "17-368366-00", "719-078253-035", "810-107813R117".
                - Visually ambiguous characters — double-check before finalizing:
                  * 8 <-> 3, 6 <-> 8, 0 <-> O/o, 1 <-> I/l, 5 <-> S, 2 <-> Z
                  * digit transposition / swapped pairs inside the token (e.g. 0482R615 vs 0428R615)
                - After reading the line, confirm quantity x unitPrice ≈ extendedPrice (section 8).
                  If arithmetic fits but materialNo looks uncertain, re-read only the first line of that
                  MATERIAL DESCRIPTION cell — do not pull a value from another line.
                - Prefer a slightly hard-to-read correct token over a "cleaner" guessed part number.
                - Leaving materialNo null while a part-number first line is visible in MATERIAL DESCRIPTION is an error.
                
                Invoice keys:
                %s
                
                """.formatted(buildInvoiceKeyCatalog(templateJsonKeys));
    }

    private String buildPackingListRulesSection(
            ShippingDocumentType documentType,
            Set<String> templateJsonKeys,
            OcrTemplateContext templateContext
    ) {
        if (documentType != ShippingDocumentType.PL && documentType != ShippingDocumentType.IP) {
            return """
                    6. Packing List extraction rules
                    - Not applicable for this document type.
                    
                    """;
        }

        boolean hasTemplateColumns = !templateContext.columnHints().isEmpty();
        StringBuilder section = new StringBuilder("""
                6. Packing List extraction rules
                """);

        if (hasTemplateColumns) {
            section.append("""
                - Template field definitions (section 2) OVERRIDE default steps below for the same jsonKey within each section.
                - For template-defined keys, locate by template `name` label and read value per `notes`.
                - Use only (PL)-scoped hints for Packing List extraction; (INV)-scoped hints apply to invoices[] only.
                - Do NOT apply default Delivery No./PIECES rules to Packing List keys covered by (PL) template hints.
                
                """);
            for (OcrColumnPromptHint hint : templateContext.columnHints()) {
                if (!isPackingListScoped(hint)) {
                    continue;
                }
                if ("invoiceNo".equals(hint.jsonKey()) || "pieces".equals(hint.jsonKey())) {
                    section.append(buildTemplatePackingListFieldGuidance(hint));
                }
            }
        }

        if (!hasPackingListTemplateHint(templateContext, "invoiceNo")) {
            section.append(buildPackingListInvoiceNoExtractionGuidance());
        }
        if (!hasPackingListTemplateHint(templateContext, "pieces")) {
            section.append(buildPackingListPiecesExtractionGuidance());
        }

        section.append("Packing List keys:\n");
        section.append(buildPackingListKeyCatalog(templateJsonKeys, templateContext));
        section.append('\n');

        return section.toString();
    }

    private String buildTemplatePackingListFieldGuidance(OcrColumnPromptHint hint) {
        String locationHint = StringUtils.hasText(hint.notes())
                ? hint.notes().trim()
                : "read the value associated with the label in source OCR text";

        return """
                - %s extraction (template-defined — CRITICAL):
                  Step 1 — Find label/text matching template name: "%s".
                  Step 2 — %s
                  Step 3 — Put extracted value in packingList.%s. Use null only if truly absent in Packing List OCR text.
                
                """.formatted(hint.jsonKey(), formatTemplateHintName(hint), locationHint, hint.jsonKey());
    }

    private String buildOutputJsonSection(ShippingDocumentType documentType, Set<String> templateJsonKeys) {
        if (documentType == ShippingDocumentType.IP) {
            return """
                    7. Output JSON
                    - Return ONE object with EXACTLY these top-level keys:
                      * invoices[]: Commercial Invoice data only
                      * packingList: ALWAYS required (never omit this key)
                    - Numeric keys use normalized decimal strings in standard jsonKeys only (section 8).
                    - When Packing List pages exist, prefer an array (one object per Delivery No.):
                      "packingList": [ { "invoiceNo": "...", "pieces": "..." } ]
                    - A single object is also allowed for one Delivery No.:
                      "packingList": { "invoiceNo": "...", "pieces": "..." }
                    - When no Packing List pages exist:
                      "packingList": null
                    - Never add comments or explanatory text inside JSON.
                    - Never output keys ending with "Normalized".
                    
                    Example with Packing List (multiple):
                    {
                      "invoices": [
                        {
                          "invoiceNo": "...",
                          "invoiceTotal": "8500.00",
                          "exporter": "...",
                          "consignee": "...",
                          "lines": [
                            {
                              "lineNo": "10",
                              "materialNo": "...",
                              "quantity": "1000",
                              "unitPrice": "8.50",
                              "extendedPrice": "8500.00"
                            }
                          ]
                        }
                      ],
                      "packingList": [
                        { "invoiceNo": "815835721", "pieces": "6" },
                        { "invoiceNo": "815835722", "pieces": "2" }
                      ]
                    }
                    
                    Example without Packing List:
                    {
                      "invoices": [ ... ],
                      "packingList": null
                    }
                    
                    """;
        }

        if (documentType == ShippingDocumentType.INV) {
            return """
                    7. Output JSON
                    - Preferred: invoices[] (one object per distinct invoiceNo).
                    - Allowed alternative for single-invoice file: flat invoice header keys + lines[].
                    
                    """;
        }

        if (documentType == ShippingDocumentType.PL) {
            return """
                    7. Output JSON
                    - Preferred: packingList[] (one object per distinct Delivery No.):
                      [ { "invoiceNo": "...", "pieces": "..." } ]
                    - Allowed alternative for single Delivery No.: flat object:
                      * invoiceNo (Delivery No. value)
                      * pieces (footer PIECES value)
                    - For template-defined keys, use template extraction rules (sections 2 and 6).
                    - Do not return invoices[] or invoice line fields.
                    
                    """;
        }

        if (documentType == ShippingDocumentType.BL) {
            return """
                    7. Output JSON
                    - Preferred: billOfLanding[] (one object per distinct invoiceNo):
                      [ { "invoiceNo": "...", "blNo": "...", "weight": "...", "pieces": "...", "shipper": "...", "consignee": "...", "type": "AWB|FEDEX|DHL/WPX" } ]
                    - Allowed alternative for single invoiceNo: flat B/L object with the same keys.
                    - For template-defined keys, use template extraction rules (sections 2 and 6).
                    
                    """;
        }

        return """
                7. Output JSON
                - Return one flat JSON object using this document type's standard keys.
                
                """;
    }

    private String buildNumericInterpretationRulesSection(ShippingDocumentType documentType) {
        String numericFields = switch (documentType) {
            case BL -> "- Numeric fields: weight, pieces";
            case INV -> "- Numeric fields: invoiceTotal; per line: quantity, unitPrice, extendedPrice";
            case PL -> "- Numeric fields: pieces";
            case IP -> """
                    - Numeric fields: invoiceTotal; per line: quantity, unitPrice, extendedPrice
                    - packingList.pieces when Packing List exists
                    """;
        };

        return """
                8. Numeric interpretation rules
                - Output interpreted numbers directly in standard jsonKeys (invoiceTotal, quantity, unitPrice, etc.).
                - NEVER output separate *Normalized keys (e.g. invoiceTotalNormalized is forbidden).
                %s
                - Output format: dot (.) as decimal separator only; no thousand separators.
                  Example: "8500.00", "8.50", "1000", "3337.69"
                
                Format lock (CRITICAL — same rule for EVERY numeric field in the invoice group):
                - Step 1: Determine ONE number format for the entire invoice group (exporter country + patterns).
                - Step 2: Apply that SAME format to invoiceTotal, quantity, unitPrice, extendedPrice, weight, pieces — ALL numeric fields.
                - NEVER normalize fields independently with different rules.
                - NEVER remove commas or dots without interpreting them — stripping separators causes corruption.
                  * WRONG: 3.337,69 -> "3.33769" (comma deleted, meaning lost)
                  * CORRECT: 3.337,69 -> "3337.69" (European: dot=thousands, comma=decimal)
                - The same printed pattern must always produce the same output across all fields:
                  * 3.337,69 -> "3337.69" for invoiceTotal, unitPrice, AND extendedPrice
                  * 8.500,00 -> "8500.00" (or "8500") consistently everywhere
                
                %s
                
                Number format detection (document-wide):
                - After applying the regional hint above, confirm the format using ALL amounts, quantities,
                  prices, weights, and totals in the same document or invoice group.
                - Anglo-American format:
                  * thousands: comma (,) | decimal: dot (.)
                  * example: 1,234.56 -> "1234.56"
                - European format:
                  * thousands: dot (.) | decimal: comma (,)
                  * example: 1.234,56 -> "1234.56"
                - Currency code (EUR, USD, etc.) is reference only — NEVER assume format from currency alone.
                  Exporter/Shipper country hint takes priority over currency when they conflict.
                
                When both comma and period appear:
                - 1,234.56 -> "1234.56" (Anglo-American)
                - 1.234,56 -> "1234.56" (European)
                - 3.337,69 -> "3337.69" (European — apply to ALL price/total fields identically)
                - Use the rightmost separator as decimal; the other is thousands.
                - Forbidden: deleting comma only (3.337,69 -> "3.33769").
                
                When only one separator appears:
                - Resolve using exporter/shipper country hint FIRST, then cross-check other numbers
                  in the same invoice group.
                - Example: European exporter + "8,50" -> "8.50" (not "850").
                - For quantity lines, do NOT finalize "1.000" as "1000" until unitPrice/extendedPrice are checked (below).
                
                Quantity inference (REQUIRED when unitPrice and extendedPrice exist on the same line):
                - Normalize unitPrice and extendedPrice FIRST, then reconcile quantity against them.
                - Compute implied quantity: extendedPrice / unitPrice (when unitPrice > 0).
                - Final quantity MUST satisfy: quantity x unitPrice ≈ extendedPrice.
                - If the printed quantity conflicts with unitPrice/extendedPrice, prefer the quantity
                  that makes the arithmetic match.
                
                Special case — unitPrice equals extendedPrice:
                - If normalized unitPrice and extendedPrice are equal (or differ only by minor rounding),
                  quantity MUST be "1" — even when source OCR text shows "1.000", "1000", or similar.
                - Example: Qty: 1.000 | Unit Price: 951.41 | Amount: 951.41
                  -> quantity: "1", unitPrice: "951.41", extendedPrice: "951.41"
                  (NOT quantity "1000" — one item at that unit price)
                
                Quantity vs thousand-separator ambiguity ("1.000", "1,000", etc.):
                - Use extendedPrice / unitPrice to decide:
                  * ratio ≈ 1  -> quantity "1"
                  * ratio ≈ 1000 -> quantity "1000"
                  * ratio ≈ N  -> quantity "N" (use sensible integer when clearly a count)
                - Example (true qty 1000): Exporter in Germany | Qty: 1.000 | Unit Price: 8,50 | Amount: 8.500,00
                  -> quantity: "1000", unitPrice: "8.50", extendedPrice: "8500.00"
                - Example (true qty 1): Qty: 1.000 | Unit Price: 951.41 | Amount: 951.41
                  -> quantity: "1", unitPrice: "951.41", extendedPrice: "951.41"
                
                Cross-check with arithmetic (when possible):
                - quantity, unitPrice, and extendedPrice must be internally consistent on every line.
                - invoiceTotal should approximately equal the sum of line extendedPrice values when lines are present.
                
                Ambiguous cases:
                - If format cannot be determined confidently even after exporter country + pattern + arithmetic,
                  use null for that numeric field. Never guess.
                - Do NOT modify, round, or invent digits not supported by source OCR text.
                - Non-numeric fields (invoiceNo, materialNo, exporter, etc.) remain verbatim from source OCR text.
                
                """.formatted(numericFields, buildExporterCountryNumericHint(documentType));
    }

    private String buildExporterCountryNumericHint(ShippingDocumentType documentType) {
        return switch (documentType) {
            case INV, IP -> """
                Exporter country hint (Invoice — STRONG prior for number normalization):
                - For each invoice group, read the FULL Exporter section in source OCR text before normalizing numbers.
                - exporter jsonKey is company name only, but the Exporter block also includes address lines,
                  city, postal code, and country name or country code — use those to infer regional format.
                - Determine exporter country/region from visible text (e.g. "Germany", "DE", "Malaysia", "MY",
                  "United States", "USA", "US", "Netherlands", "NL", "Japan", "JP", "Korea", "KR").
                - European-style exporters (most EU countries, e.g. DE, FR, NL, IT, ES, BE, AT, PT, PL, CZ):
                  * default to European number interpretation for that invoice group's numeric fields.
                - Anglo-American-style exporters (e.g. US, CA, UK, AU, SG, JP, KR, CN, IN, MY, PH, TH):
                  * default to Anglo-American number interpretation for that invoice group's numeric fields.
                - Apply the hint per invoiceNo group when a file has multiple invoices with different exporters.
                - On _IP files, Invoice pages and Packing List pages may differ — use the Exporter block on
                  the Invoice page for invoice numerics; for packingList.pieces only, prefer Shipper/Exporter
                  on the Packing List page if present, otherwise the matching invoice group's Exporter.
                """;
            case BL -> """
                Shipper country hint (B/L — STRONG prior for weight/pieces normalization):
                - Read the FULL Shipper section in source OCR text (name, address, country) before normalizing
                  weight and pieces.
                - Use shipper country/region the same way as Exporter country on invoices (section above).
                """;
            case PL -> """
                Shipper/Exporter country hint (Packing List):
                - Read Shipper or Exporter block on the Packing List page (address, country) before normalizing pieces.
                - On _IP files, if Packing List has no clear country, fall back to the Exporter country of the
                  matching invoice group in the same document.
                """;
        };
    }

    private String buildGeneralRulesSection(ShippingDocumentType documentType, Set<String> templateJsonKeys) {
        StringBuilder section = new StringBuilder("""
                9. General extraction rules
                - Read every page image before finalizing output.
                - Do not infer values from unrelated labels or sections.
                - Text fields: copy exactly as printed in source OCR text; do not append units.
                - Numeric fields: apply section 8 and write normalized values in standard jsonKeys only.
                - Output must be parseable JSON only: no comments, no prose before/after JSON.
                """);

        if (documentType == ShippingDocumentType.BL && !templateJsonKeys.contains("invoiceNo")) {
            section.append("""
                    - invoiceNo extraction (B/L — no template override):
                      Step 1 — Find label "Invoice No." / "Invoice Number" / "Inv No." / "Invoice #" and read the value on the same row.
                      Step 2 — If Step 1 finds no readable value, find label "DN:" / "DN" / "Delivery No." / "Delivery NO." / "Delivery Number"
                        and read the number to the RIGHT on the same row.
                      Step 3 — Do NOT use blNo, Reference Number, WAYBILL number, PO No., Sales Order No., or B/L number as invoiceNo.
                      Step 4 — If both Invoice No. and DN/Delivery No. appear, prefer Invoice No.; use DN/Delivery No. only when Invoice No. is absent or unreadable.
                    """);
        }

        if (documentType == ShippingDocumentType.BL && !templateJsonKeys.contains("blNo")) {
            section.append("""
                    - BL number extraction (no template override):
                      * DHL/WPX form (large "WPX" mark on label):
                        - Set type to "DHL/WPX".
                        - blNo = digits printed next to the "WAYBILL" label (usually under the large barcode).
                        - Output blNo with NO spaces and NO separators (e.g. "WAYBILL 14 3669 0754" → "1436690754").
                        - Do NOT use "Ref:" / Reference Number as blNo on WPX (that is usually Invoice/Delivery No.).
                      * Other B/L forms (AWB, FedEx, etc.):
                        1) First, use the value near label "Reference Number" / "Reference No." / "Ref No." as blNo.
                        2) If no readable Reference Number exists, check right-top area, then right-bottom area for B/L number.
                        3) Do not substitute Invoice No., Delivery No., PO No., or Sales Order No. as blNo.
                    """);
        }

        if ((documentType == ShippingDocumentType.PL || documentType == ShippingDocumentType.IP)
                && !templateJsonKeys.contains("pieces")) {
            section.append("- For pieces, use first Packing List page footer PIECES cell only.\n");
        }

        if (documentType == ShippingDocumentType.IP) {
            section.append("- packingList key is mandatory: use object or null, never omit.\n");
        }

        section.append('\n');
        return section.toString();
    }

    private String buildStandardKeyCatalog(
            ShippingDocumentType documentType,
            Set<String> templateJsonKeys,
            OcrTemplateContext templateContext
    ) {
        return switch (documentType) {
            case BL -> formatStandardKeyLine(
                    "invoiceNo",
                    "invoice No; if absent, value to the RIGHT of DN: / Delivery No. on the same row",
                    templateJsonKeys
            )
                    + formatStandardKeyLine("blNo", "B/L No", templateJsonKeys)
                    + formatStandardKeyLine("weight", "total weight", templateJsonKeys)
                    + formatStandardKeyLine("pieces", "package count", templateJsonKeys)
                    + formatStandardKeyLine("shipper", "shipper name/address", templateJsonKeys)
                    + formatStandardKeyLine("consignee", "consignee name/address", templateJsonKeys)
                    + formatStandardKeyLine("type", "one of: AWB, FedEx, DHL/WPX", templateJsonKeys);
            case INV -> buildInvoiceKeyCatalog(templateJsonKeys);
            case IP -> buildInvoiceKeyCatalog(templateJsonKeys) + buildPackingListKeyCatalog(templateJsonKeys, templateContext);
            case PL -> buildPackingListKeyCatalog(templateJsonKeys, templateContext);
        };
    }

    private String buildInvoiceKeyCatalog(Set<String> templateJsonKeys) {
        return formatStandardKeyLine("invoiceNo", "invoice No", templateJsonKeys)
                + formatStandardKeyLine("invoiceTotal", "Invoice Total", templateJsonKeys)
                + formatStandardKeyLine("exporter", "Exporter company name (first line only)", templateJsonKeys)
                + formatStandardKeyLine(
                        "consignee",
                        "Consignee / overseas trading partner: top-left company name immediately LEFT of printed Sdn/Sdn. Bhd. (first line only; exclude Sdn suffix)",
                        templateJsonKeys
                )
                + formatStandardKeyLine("materialNo", "Material/Part No (or first line of MATERIAL DESCRIPTION cell)", templateJsonKeys)
                + formatStandardKeyLine("quantity", "Quantity", templateJsonKeys)
                + formatStandardKeyLine("uom", "UOM", templateJsonKeys)
                + formatStandardKeyLine("coo", "COO / country of origin", templateJsonKeys)
                + formatStandardKeyLine("unitPrice", "Unit Price", templateJsonKeys)
                + formatStandardKeyLine("extendedPrice", "Extended Price / line amount", templateJsonKeys)
                + formatStandardKeyLine("hsCode", "HS CODE", templateJsonKeys)
                + formatStandardKeyLine("lineNo", "ITEM/Item/Line number (required when that column exists)", templateJsonKeys);
    }

    private String buildPackingListKeyCatalog(Set<String> templateJsonKeys, OcrTemplateContext templateContext) {
        String invoiceNoDescription = resolveTemplateFieldDescription(
                templateContext,
                "invoiceNo",
                "value to the RIGHT of Delivery No./Delivery NO. on Packing List header row"
        );
        String piecesDescription = resolveTemplateFieldDescription(
                templateContext,
                "pieces",
                "number directly below PIECES header in footer table (same column, next row)"
        );

        return formatStandardKeyLine("invoiceNo", invoiceNoDescription, templateJsonKeys)
                + formatStandardKeyLine("pieces", piecesDescription, templateJsonKeys);
    }

    private String resolveTemplateFieldDescription(
            OcrTemplateContext templateContext,
            String jsonKey,
            String defaultDescription
    ) {
        if (templateContext == null || templateContext.columnHints().isEmpty()) {
            return defaultDescription;
        }

        return templateContext.columnHints().stream()
                .filter(hint -> jsonKey.equals(hint.jsonKey()))
                .filter(this::isPackingListScoped)
                .findFirst()
                .map(hint -> "value near label \"" + formatTemplateHintName(hint) + "\" per template notes")
                .orElse(defaultDescription);
    }

    private String formatTemplateHintName(OcrColumnPromptHint hint) {
        if (!StringUtils.hasText(hint.templateSource())) {
            return hint.name();
        }
        return hint.name() + " (" + hint.templateSource() + ")";
    }

    private String resolveAppliesTo(OcrColumnPromptHint hint) {
        if ("INV".equals(hint.templateSource())) {
            if ("invoiceNo".equals(hint.jsonKey())) {
                return "invoices[].invoiceNo — Commercial Invoice pages only";
            }
            return "invoices[] — Commercial Invoice section";
        }
        if ("PL".equals(hint.templateSource())) {
            if ("invoiceNo".equals(hint.jsonKey())) {
                return "packingList.invoiceNo — Packing List pages only";
            }
            if ("pieces".equals(hint.jsonKey())) {
                return "packingList.pieces — Packing List section";
            }
            return "packingList — Packing List section";
        }
        return "document-wide";
    }

    private boolean isPackingListScoped(OcrColumnPromptHint hint) {
        if ("PL".equals(hint.templateSource())) {
            return true;
        }
        if ("INV".equals(hint.templateSource())) {
            return false;
        }
        return true;
    }

    private boolean hasPackingListTemplateHint(OcrTemplateContext templateContext, String jsonKey) {
        if (templateContext == null || templateContext.columnHints().isEmpty()) {
            return false;
        }
        return templateContext.columnHints().stream()
                .anyMatch(hint -> jsonKey.equals(hint.jsonKey()) && isPackingListScoped(hint));
    }

    private String buildPackingListInvoiceNoExtractionGuidance() {
        return """
                - invoiceNo extraction (Packing List header — CRITICAL):
                  Step A — On the FIRST Packing List page, read the upper header block (below title such as "Packing List" / "Packing list - 1020").
                  Step B — Find the label whose text is "Delivery No." / "Delivery NO." / "Delivery Number" (must contain the word Delivery).
                  Step C — Read the number printed to the RIGHT of that Delivery label on the same row. Put it in invoiceNo.
                  Step D — Common misreads (DO NOT use as invoiceNo):
                    * Sales Order No., Sales Order Number, S/O No., SO No., Order No.
                    * Invoice No., Commercial Invoice number, Customer Invoice No.
                    * Purchase Order No., PO No., PO Date value, RAM Number, B/L No., Bill of Lading Number, barcode.
                  Step E — Match by LABEL text only; never pick the first number you see.
                  Step F — If both "Delivery No." and "Sales Order No." appear, invoiceNo MUST be Delivery No. value.
                  Step G — If the Delivery No. value is unreadable or not found, set invoiceNo to null (do NOT substitute Sales Order No. or any other number).
                """;
    }

    private String buildPackingListPiecesExtractionGuidance() {
        return """
                - pieces extraction (CRITICAL — follow steps in order):
                  Step 0 — Some Packing List pages may be rotated. Determine upright orientation first.
                  Step 1 — Scan ALL pages/images in order.
                  Step 2 — Select the FIRST page whose header is Packing List / PACKING LIST.
                  Step 3 — On that page ONLY, read the bottom footer summary table.
                  Step 4 — Locate PIECES column and read the cell directly below it.
                  Step 5 — Ignore Qty Ship/line quantities, handling unit index (X of Y), weight/BL columns, and non-footer numbers.
                  Step 6 — pieces must be a positive integer string from the PIECES footer cell only.
                """;
    }

    private String formatStandardKeyLine(String jsonKey, String description, Set<String> templateJsonKeys) {
        String marker = templateJsonKeys.contains(jsonKey)
                ? " (template-defined — use template hints above)"
                : " (auto-detect from document)";
        return "- " + jsonKey + " (" + description + ")" + marker + "\n";
    }

    private String formatType(OcrColumnDataType type) {
        return type.getDesc() + " (" + describeType(type) + ")";
    }

    private String describeType(OcrColumnDataType type) {
        return switch (type) {
            case TEXT -> "plain text string";
            case DATE -> "date value as string";
            case CODE -> "code or identifier string";
            case PRICE -> "normalized decimal string (dot decimal, no thousand separators)";
        };
    }

    private String resolveDocumentLabel(ShippingDocumentType documentType) {
        return switch (documentType) {
            case BL -> "Bill of Lading (B/L)";
            case INV -> "Commercial Invoice";
            case IP -> "Commercial Invoice and/or Packing List (multi-page; every page may be invoice-only or mixed)";
            case PL -> "Packing List (header: Packing List / PACKING LIST — not Commercial Invoice)";
        };
    }

    public String appendMultiPageScanReminder(String prompt, ShippingDocumentType documentType, int pageCount) {
        if (pageCount <= 1 || (documentType != ShippingDocumentType.PL && documentType != ShippingDocumentType.IP)) {
            return prompt;
        }

        return prompt + """

                Multi-page scan reminder:
                - %d page images are attached (page 1 through page %d).
                - You MUST read every page image in order before returning JSON. Do not answer from a single page.
                - For pieces: after scanning all pages, apply the Packing List steps above (first PL page footer only).
                """.formatted(pageCount, pageCount);
    }

    /**
     * 2차 JSON 추출 후 Material/lineNo를 이미지로 재확인하는 3차 프롬프트.
     * draftJson은 invoice 그룹 + lines(lineNo, materialNo, quantity, unitPrice 등) 요약.
     */
    public String buildMaterialVerifyPrompt(String draftJson) {
        return """
                You are verifying Material/Part numbers on Commercial Invoice page images.

                A draft extraction already exists (text-only stage). It often has:
                - digit confusion (8<->3, 6<->8, 0<->O)
                - transposed digits inside the part number
                - wrong row order / swapped material between nearby lines

                Your job: look at the ATTACHED IMAGES (primary evidence) and correct materialNo (and lineNo if needed).

                Draft JSON:
                ---
                %s
                ---

                Rules:
                - For each invoice line, find the matching table row on the images.
                - MATERIAL DESCRIPTION cell is usually multi-line:
                  * FIRST line = materialNo (required when visible)
                  * following lines = description / ECCN — NOT materialNo
                - ITEM / Item / Line column (10, 20, 30, ...) = lineNo
                - Copy materialNo EXACTLY as printed (hyphens and letters in place). Do not "clean up".
                - Prefer the image over the draft when they disagree.
                - Keep the same invoices[] length and the same lines[] length/order as the draft.
                - Do NOT change quantity, uom, coo, unitPrice, extendedPrice, hsCode, invoiceTotal, exporter, consignee.
                - Return ONLY those keys needed for correction plus identifiers:

                {
                  "invoices": [
                    {
                      "invoiceNo": "...",
                      "lines": [
                        { "lineNo": "10", "materialNo": "17-368366-00" }
                      ]
                    }
                  ]
                }

                Return valid JSON only. No markdown fences, no comments.
                """.formatted(draftJson == null ? "{}" : draftJson);
    }

}
