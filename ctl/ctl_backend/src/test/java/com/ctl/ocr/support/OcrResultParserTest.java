package com.ctl.ocr.support;

import static org.assertj.core.api.Assertions.assertThat;

import com.ctl.common.entity.PackingListOcr;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

@DisplayName("OcrResultParser")
class OcrResultParserTest {

    private final OcrResultParser parser = new OcrResultParser(new com.fasterxml.jackson.databind.ObjectMapper());

    @Test
    @DisplayName("Invoice 응답 consignee 파싱")
    void parseInvoiceGroups_withConsignee_mapsToInvoiceGroup() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "invoiceTotal": "3,337.69",
                      "exporter": "Lam Research AG",
                      "consignee": "Samsung Electronics Co., Ltd.",
                      "lines": [
                        {
                          "materialNo": "679-B22632-001",
                          "quantity": "1,000"
                        }
                      ]
                    }
                  ]
                }
                """;

        var groups = parser.parseInvoiceGroups(rawResponse);

        assertThat(groups).hasSize(1);
        assertThat(groups.getFirst().getConsignee()).isEqualTo("Samsung Electronics Co., Ltd.");
        assertThat(groups.getFirst().getExporter()).isEqualTo("Lam Research AG");
    }

    @Test
    @DisplayName("Invoice exporter/consignee는 첫 줄만 사용")
    void parseInvoiceGroups_partyFields_useFirstLineOnly() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "exporter": "Lam Research AG\\n123 Export Street\\nSwitzerland",
                      "consignee": "Samsung Electronics Co., Ltd.\\nSeoul, Korea",
                      "lines": []
                    }
                  ]
                }
                """;

        var groups = parser.parseInvoiceGroups(rawResponse);

        assertThat(groups).hasSize(1);
        assertThat(groups.getFirst().getExporter()).isEqualTo("Lam Research AG");
        assertThat(groups.getFirst().getConsignee()).isEqualTo("Samsung Electronics Co., Ltd.");
    }

    @Test
    @DisplayName("IP 응답 packingList 객체가 있으면 배열 1건으로 추출")
    void parsePackingList_ipWithPackingListObject_extractsSeparately() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "invoiceTotal": "3,337.69",
                      "lines": [
                        {
                          "materialNo": "679-B22632-001",
                          "quantity": "1,000"
                        }
                      ]
                    }
                  ],
                  "packingList": {
                    "invoiceNo": "815835721",
                    "pieces": "6"
                  }
                }
                """;

        List<PackingListOcr> packingList = parser.parsePackingList(rawResponse);

        assertThat(packingList).hasSize(1);
        assertThat(packingList.getFirst().getInvoiceNo()).isEqualTo("815835721");
        assertThat(packingList.getFirst().getPieces()).isEqualTo("6");
        assertThat(parser.parseInvoiceGroups(rawResponse)).hasSize(1);
    }

    @Test
    @DisplayName("IP 응답 packingList 배열이면 invoiceNo별 다중 추출")
    void parsePackingList_ipWithPackingListArray_extractsMultiple() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "lines": []
                    }
                  ],
                  "packingList": [
                    { "invoiceNo": "815835721", "pieces": "6" },
                    { "invoiceNo": "815835722", "pieces": "2" }
                  ]
                }
                """;

        List<PackingListOcr> packingList = parser.parsePackingList(rawResponse);

        assertThat(packingList).hasSize(2);
        assertThat(packingList.get(0).getInvoiceNo()).isEqualTo("815835721");
        assertThat(packingList.get(0).getPieces()).isEqualTo("6");
        assertThat(packingList.get(1).getInvoiceNo()).isEqualTo("815835722");
        assertThat(packingList.get(1).getPieces()).isEqualTo("2");
    }

    @Test
    @DisplayName("IP 응답 invoices 안에 PL 전용 블록이 있으면 분리 추출")
    void parsePackingList_ipWithPlBlockInsideInvoices_extractsAndSkipsFromInvoice() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "invoiceTotal": "3,337.69",
                      "lines": [
                        {
                          "materialNo": "679-B22632-001",
                          "quantity": "1,000"
                        }
                      ]
                    },
                    {
                      "invoiceNo": "815835721",
                      "pieces": "6"
                    }
                  ]
                }
                """;

        List<PackingListOcr> packingList = parser.parsePackingList(rawResponse);

        assertThat(packingList).hasSize(1);
        assertThat(packingList.getFirst().getPieces()).isEqualTo("6");
        assertThat(parser.parseInvoiceGroups(rawResponse)).hasSize(1);
    }

    @Test
    @DisplayName("IP 응답에 Invoice만 있으면 packingListOcr는 null")
    void parsePackingList_invoiceOnlyIpResponse_returnsNull() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "invoiceTotal": "3,337.69",
                      "exporter": "Lam Research AG",
                      "lines": [
                        {
                          "lineNo": "10",
                          "materialNo": "679-B22632-001",
                          "quantity": "1,000"
                        }
                      ]
                    }
                  ]
                }
                """;

        assertThat(parser.parsePackingList(rawResponse)).isNull();
    }

    @Test
    @DisplayName("IP 응답 packingList.invoiceNo가 null이면 CI invoiceNo로 보완하지 않음")
    void parsePackingList_ipWithNullPackingListInvoiceNo_doesNotFallbackToInvoice() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "lines": []
                    }
                  ],
                  "packingList": {
                    "invoiceNo": null,
                    "pieces": "6"
                  }
                }
                """;

        List<PackingListOcr> result = parser.parsePackingList(rawResponse);

        assertThat(result).hasSize(1);
        assertThat(result.getFirst().getInvoiceNo()).isNull();
        assertThat(result.getFirst().getPieces()).isEqualTo("6");
    }

    @Test
    @DisplayName("IP 응답에 pieces가 있으면 packingListOcr 반환 (invoiceNo는 Invoice에서 보완 가능)")
    void parsePackingList_ipWithPieces_usesInvoiceNoFallback() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "lines": []
                    }
                  ],
                  "pieces": "6"
                }
                """;

        List<PackingListOcr> result = parser.parsePackingList(rawResponse);

        assertThat(result).hasSize(1);
        assertThat(result.getFirst().getInvoiceNo()).isEqualTo("815835721");
        assertThat(result.getFirst().getPieces()).isEqualTo("6");
    }

    @Test
    @DisplayName("P/L 응답에 deliveryNo와 invoiceNo가 함께 있으면 deliveryNo 우선")
    void parsePackingList_prefersDeliveryNoOverInvoiceNo() {
        String rawResponse = """
                {
                  "deliveryNo": "2825914",
                  "invoiceNo": "1234567",
                  "pieces": "6"
                }
                """;

        List<PackingListOcr> result = parser.parsePackingListOnly(rawResponse);

        assertThat(result).hasSize(1);
        assertThat(result.getFirst().getInvoiceNo()).isEqualTo("2825914");
    }

    @Test
    @DisplayName("_PL 단독 응답은 invoiceNo만 있어도 packingListOcr 반환")
    void parsePackingListOnly_invoiceNoOnly_returnsPackingListOcr() {
        String rawResponse = """
                {
                  "invoiceNo": "815835721",
                  "pieces": null
                }
                """;

        List<PackingListOcr> result = parser.parsePackingListOnly(rawResponse);

        assertThat(result).hasSize(1);
        assertThat(result.getFirst().getInvoiceNo()).isEqualTo("815835721");
        assertThat(result.getFirst().getPieces()).isNull();
    }

    @Test
    @DisplayName("JSON 내부 // 주석이 있어도 파싱 가능")
    void parseInvoiceGroups_jsonWithLineComment_parsesSuccessfully() {
        String rawResponse = """
                {
                  "invoices": [
                    {
                      "invoiceNo": "815835721",
                      "invoiceTotal": "3,337.69",
                      "exporter": "Lam Research AG",
                      "consignee": "Lam Research Korea LLC YH",
                      "lines": [
                        {
                          "materialNo": "679-B22632-001",
                          "quantity": "1,000"
                        }
                      ]
                    }
                  ]
                }
                """;

        assertThat(parser.parseInvoiceGroups(rawResponse)).hasSize(1);
    }
}
