package com.ctl.ocr.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.ai.OpenAiClient;
import com.ctl.ocr.dto.res.InvoiceOcrLineRes;
import com.ctl.ocr.dto.res.InvoiceOcrRes;
import com.ctl.ocr.support.OcrPromptFactory;
import com.ctl.ocr.support.OcrResultParser;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class OcrMaterialVerifyServiceTest {

    @Mock
    private OpenAiClient openAiClient;

    private OcrMaterialVerifyService service;

    @BeforeEach
    void setUp() {
        service = new OcrMaterialVerifyService(
                openAiClient,
                new OcrPromptFactory(),
                new OcrResultParser(new ObjectMapper()),
                new ObjectMapper()
        );
    }

    @Test
    void applyCorrections_invoice순서변경_invoiceNo로_매칭한다() {
        List<InvoiceOcrRes> draft = List.of(
                invoice("A-1", line("10", "MAT-A", "1", "10", "10")),
                invoice("B-2", line("10", "MAT-B", "2", "20", "40"))
        );

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "B-2",
                      "lines": [{ "lineNo": "10", "materialNo": "MAT-B-FIXED", "quantity": "2", "unitPrice": "20", "extendedPrice": "40" }]
                    },
                    {
                      "invoiceNo": "A-1",
                      "lines": [{ "lineNo": "10", "materialNo": "MAT-A-FIXED", "quantity": "1", "unitPrice": "10", "extendedPrice": "10" }]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(draft, verified);

        assertThat(result.get(0).getLines().getFirst().getMaterialNo()).isEqualTo("MAT-A-FIXED");
        assertThat(result.get(1).getLines().getFirst().getMaterialNo()).isEqualTo("MAT-B-FIXED");
    }

    @Test
    void applyCorrections_invoice번호다르면_같은인덱스여도_수정하지_않는다() {
        List<InvoiceOcrRes> draft = List.of(
                invoice("A-1", line("10", "KEEP-ME", null, null, null))
        );

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "Z-9",
                      "lines": [{ "lineNo": "10", "materialNo": "SHOULD-NOT-APPLY" }]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(draft, verified);

        assertThat(result.getFirst().getLines().getFirst().getMaterialNo()).isEqualTo("KEEP-ME");
    }

    @Test
    void applyCorrections_lineNo동일하면_materialNo를_보정한다() {
        InvoiceOcrRes draft = invoice("815793596",
                line("10", "17-363868-00", null, null, null),
                line("20", "719-327953-053", null, null, null)
        );

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815793596",
                      "lines": [
                        { "lineNo": "10", "materialNo": "17-368366-00" },
                        { "lineNo": "20", "materialNo": "719-078253-035" }
                      ]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getLines().get(0).getMaterialNo()).isEqualTo("17-368366-00");
        assertThat(result.getFirst().getLines().get(1).getMaterialNo()).isEqualTo("719-078253-035");
    }

    @Test
    void applyCorrections_lineNo다르고_배열위치만_같으면_수정하지_않는다() {
        InvoiceOcrRes draft = invoice("INV-1",
                line("10", "KEEP-10", "1", "1", "1"),
                line("20", "KEEP-20", "2", "2", "4")
        );

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "INV-1",
                      "lines": [
                        { "lineNo": "99", "materialNo": "WRONG-A", "quantity": "9", "unitPrice": "9", "extendedPrice": "9" },
                        { "lineNo": "88", "materialNo": "WRONG-B", "quantity": "8", "unitPrice": "8", "extendedPrice": "8" }
                      ]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getLines().get(0).getMaterialNo()).isEqualTo("KEEP-10");
        assertThat(result.getFirst().getLines().get(1).getMaterialNo()).isEqualTo("KEEP-20");
    }

    @Test
    void applyCorrections_lineNo없어도_수량단가금액으로_유일매칭되면_보정한다() {
        InvoiceOcrRes draft = invoice("INV-1",
                line(null, "OLD-MAT", "40", "270", "10800"),
                line(null, "OTHER", "1", "1", "1")
        );

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "INV-1",
                      "lines": [
                        { "lineNo": "10", "materialNo": "NEW-MAT", "quantity": "40", "unitPrice": "270", "extendedPrice": "10800" },
                        { "lineNo": "20", "materialNo": "OTHER-X", "quantity": "1", "unitPrice": "1", "extendedPrice": "1" }
                      ]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getLines().get(0).getMaterialNo()).isEqualTo("NEW-MAT");
        // UNIQUE_FIELD_MATCH: 기존 lineNo가 없으면 verified lineNo 보완 가능
        assertThat(result.getFirst().getLines().get(0).getLineNo()).isEqualTo("10");
        assertThat(result.getFirst().getLines().get(1).getMaterialNo()).isEqualTo("OTHER-X");
        assertThat(result.getFirst().getLines().get(1).getLineNo()).isEqualTo("20");
    }

    @Test
    void applyCorrections_보조필드후보가_여러개면_수정하지_않는다() {
        InvoiceOcrRes draft = invoice("INV-1",
                line(null, "KEEP", "10", "10", "100")
        );

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "INV-1",
                      "lines": [
                        { "lineNo": "10", "materialNo": "A", "quantity": "10", "unitPrice": "10", "extendedPrice": "100" },
                        { "lineNo": "20", "materialNo": "B", "quantity": "10", "unitPrice": "10", "extendedPrice": "100" }
                      ]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getLines().getFirst().getMaterialNo()).isEqualTo("KEEP");
    }

    @Test
    void applyCorrections_검증값이_빈문자열이면_기존값을_유지한다() {
        InvoiceOcrRes draft = invoice("INV-1", line("10", "KEEP", null, null, null));

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "INV-1",
                      "lines": [{ "lineNo": "10", "materialNo": "" }]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getLines().getFirst().getMaterialNo()).isEqualTo("KEEP");
    }

    @Test
    void applyCorrections_매칭모호하면_다른_materialNo라도_유지한다() {
        InvoiceOcrRes draft = invoice("INV-1",
                line("10", "KEEP-10", "1", "1", "1"),
                line("20", "KEEP-20", "2", "2", "4")
        );

        // lineNo 불일치 + 보조필드도 불일치 → 모호/실패 → 유지
        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "INV-1",
                      "lines": [
                        { "lineNo": "30", "materialNo": "CHANGED", "quantity": "9", "unitPrice": "9", "extendedPrice": "9" },
                        { "lineNo": "40", "materialNo": "CHANGED-2", "quantity": "8", "unitPrice": "8", "extendedPrice": "8" }
                      ]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getLines().get(0).getMaterialNo()).isEqualTo("KEEP-10");
        assertThat(result.getFirst().getLines().get(1).getMaterialNo()).isEqualTo("KEEP-20");
    }

    @Test
    void numericOrTextEquals_천단위콤마와_정수를_동일하게_본다() {
        assertThat(service.numericOrTextEquals("1,000.00", "1000")).isTrue();
        assertThat(service.numericOrTextEquals("1000.00", "1000")).isTrue();
        assertThat(service.numericOrTextEquals("1,000.01", "1000")).isFalse();
    }

    @Test
    void applyCorrections_검증결과가_더_많아도_새_라인_추가하지_않는다() {
        InvoiceOcrRes draft = invoice("INV-1", line("10", "ONLY", null, null, null));

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "INV-1",
                      "lines": [
                        { "lineNo": "10", "materialNo": "ONLY-FIXED" },
                        { "lineNo": "20", "materialNo": "EXTRA" },
                        { "lineNo": "30", "materialNo": "EXTRA-2" }
                      ]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getLines()).hasSize(1);
        assertThat(result.getFirst().getLines().getFirst().getMaterialNo()).isEqualTo("ONLY-FIXED");
    }

    @Test
    void applyCorrections_잘못된JSON이면_draft유지() {
        InvoiceOcrRes draft = invoice("1", line("10", "AAA", null, null, null));

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), "not-json");

        assertThat(result.getFirst().getLines().getFirst().getMaterialNo()).isEqualTo("AAA");
    }

    @Test
    void applyCorrections_단일Invoice_단일Line_fallback으로_보정한다() {
        InvoiceOcrRes draft = invoice(null, line(null, "OLD", null, null, null));

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "ONLY-1",
                      "lines": [{ "lineNo": "10", "materialNo": "NEW" }]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getInvoiceNo()).isEqualTo("ONLY-1");
        assertThat(result.getFirst().getLines().getFirst().getMaterialNo()).isEqualTo("NEW");
        assertThat(result.getFirst().getLines().getFirst().getLineNo()).isEqualTo("10");
    }

    @Test
    void applyCorrections_uniqueField매칭시_기존_lineNo는_덮어쓰지_않는다() {
        InvoiceOcrRes draft = invoice("INV-1",
                line("10", "OLD", "5", "5", "25")
        );

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "INV-1",
                      "lines": [
                        { "lineNo": "99", "materialNo": "NEW", "quantity": "5", "unitPrice": "5", "extendedPrice": "25" }
                      ]
                    }
                  ]
                }
                """;

        // draft lineNo=10, verified=99 → EXACT 실패. 보조필드로 UNIQUE 매칭 → material 보정, lineNo 유지
        List<InvoiceOcrRes> result = service.applyCorrections(List.of(draft), verified);

        assertThat(result.getFirst().getLines().getFirst().getMaterialNo()).isEqualTo("NEW");
        assertThat(result.getFirst().getLines().getFirst().getLineNo()).isEqualTo("10");
    }

    @Test
    void applyCorrections_검증Invoice가_더_많아도_draft만_유지한다() {
        List<InvoiceOcrRes> draft = new ArrayList<>();
        draft.add(invoice("A-1", line("10", "KEEP", null, null, null)));

        String verified = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "A-1",
                      "lines": [{ "lineNo": "10", "materialNo": "FIXED" }]
                    },
                    {
                      "invoiceNo": "EXTRA",
                      "lines": [{ "lineNo": "10", "materialNo": "NOPE" }]
                    }
                  ]
                }
                """;

        List<InvoiceOcrRes> result = service.applyCorrections(draft, verified);

        assertThat(result).hasSize(1);
        assertThat(result.getFirst().getLines().getFirst().getMaterialNo()).isEqualTo("FIXED");
    }

    private static InvoiceOcrRes invoice(String invoiceNo, InvoiceOcrLineRes... lines) {
        return InvoiceOcrRes.builder()
                .invoiceNo(invoiceNo)
                .lines(List.of(lines))
                .build();
    }

    private static InvoiceOcrLineRes line(
            String lineNo,
            String materialNo,
            String quantity,
            String unitPrice,
            String extendedPrice
    ) {
        return InvoiceOcrLineRes.builder()
                .lineNo(lineNo)
                .materialNo(materialNo)
                .quantity(quantity)
                .unitPrice(unitPrice)
                .extendedPrice(extendedPrice)
                .build();
    }
}
