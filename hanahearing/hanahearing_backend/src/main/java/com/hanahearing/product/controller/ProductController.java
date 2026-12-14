package com.hanahearing.product.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.incoming.dto.IncomingHistoryReq;
import com.hanahearing.incoming.service.IncomingService;
import com.hanahearing.product.dto.request.ProductRequest;
import com.hanahearing.product.dto.request.SaleHistoryReq;
import com.hanahearing.product.dto.response.BatteryResponse;
import com.hanahearing.product.dto.response.IncomingHistoryResponse;
import com.hanahearing.product.dto.response.ManufacturerResponse;
import com.hanahearing.product.dto.response.OutputResponse;
import com.hanahearing.product.dto.response.PlatformResponse;
import com.hanahearing.product.dto.response.ProductCategoryResponse;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.product.dto.response.ProductListResponse;
import com.hanahearing.product.dto.response.SaleHistoryResponse;
import com.hanahearing.product.dto.response.TypeResponse;
import com.hanahearing.product.service.ProductExcelDownloadService;
import com.hanahearing.product.service.ProductExcelUploaderService;
import com.hanahearing.product.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/product")
@Tag(name = "상품 관리", description = "상품 관련 API")
public class ProductController {

	private final ProductService productService;
	private final IncomingService incomingService;
	private final ProductExcelUploaderService productExcelUploaderService;
	private final ProductExcelDownloadService productExcelDownloadService;

	@GetMapping("/manufacturer")
	@Operation(summary = "제조사 리스트 조회")
	public ResponseEntity<List<ManufacturerResponse>> getManufacturer() {
		return DefaultRes.build(productService.getManufacturerList());
	}

	@GetMapping("/category")
	@Operation(summary = "상품 종류 리스트 조회")
	public ResponseEntity<List<ProductCategoryResponse>> getCategory(
			@RequestParam(required = false) String manufacturerId
	) {
		return DefaultRes.build(productService.findProductCategorySelectOption(manufacturerId));
	}

	@GetMapping("/platform")
	@Operation(summary = "플랫폼 리스트 조회")
	public ResponseEntity<List<PlatformResponse>> getPlatform(
			@RequestParam(required = false) String manufacturerId,
			@RequestParam(required = false) String categoryId
	) {
		return DefaultRes.build(
				productService.findPlatformSelectOption(manufacturerId, categoryId));
	}

	@GetMapping("/output")
	@Operation(summary = "보청기 출력 리스트 조회")
	public ResponseEntity<List<OutputResponse>> getOutput(
			@RequestParam(required = false) String manufacturerId,
			@RequestParam(required = false) String categoryId) {
		return DefaultRes.build(
				productService.findOutputSelectOption(manufacturerId, categoryId));
	}

	@GetMapping("/type")
	@Operation(summary = "보청기 타입 리스트 조회")
	public ResponseEntity<List<TypeResponse>> getType(
			@RequestParam(required = false) String manufacturerId,
			@RequestParam(required = false) String categoryId) {
		return DefaultRes.build(productService.findTypeSelectOption(manufacturerId, categoryId));
	}

	@GetMapping("/battery")
	@Operation(summary = "보청기 배터리 리스트 조회")
	public ResponseEntity<List<BatteryResponse>> getBattery(
			@RequestParam(required = false) String manufacturerId,
			@RequestParam(required = false) String categoryId) {
		return DefaultRes.build(productService.findBatterySelectOption(manufacturerId, categoryId));
	}

	@GetMapping
	@Operation(summary = "상품 목록 조회",
			description = "카테고리, 플랫폼, 제조사, 타입, 출력 필터 / 상품명, 시리얼번호 검색")
	public ResponseEntity<ProductListResponse> getProductList(
			@AuthenticationPrincipal User user,
			@RequestParam(required = false) Integer categoryId,
			@RequestParam(required = false) Integer manufacturerId,
			@RequestParam(required = false) Integer platformId,
			@RequestParam(required = false) String typeValue,
			@RequestParam(required = false) String outputValue,
			@RequestParam(required = false) String productName,
			@RequestParam(required = false) String serialNumber,
			@RequestParam(required = false) Boolean isPromotion,
			@RequestParam(required = false) Boolean isSubsidy,
			@RequestParam(required = false) Integer page,
			@RequestParam(required = false) Integer size,
			@Schema(description = "보유 보청기 추가 - 새 보청기 등록 - 상품 목록에서 사용하는 파라미터") @RequestParam(required =
					false) String manufacturerName,
			@Schema(description = "충전 타입") @RequestParam(required = false) String chargingType,
			@RequestParam(required = false) String sortBy,
			@RequestParam(required = false) String sortDir
	) {
		int safePage = (page == null || page <= 0) ? 1 : page; // 디폴트: 1페이지
		int safeSize = (size == null || size <= 0) ? 10 : size; // 디폴트: 10개

		var result = productService.getProductList(user, categoryId, manufacturerId, platformId,
				typeValue, outputValue, productName, serialNumber, isPromotion, isSubsidy, safePage,
				safeSize, manufacturerName, chargingType, sortBy, sortDir);
		return DefaultRes.build(result);
	}

	@GetMapping("/{productId}")
	@Operation(summary = "상품 상세 정보 조회")
	public ResponseEntity<ProductDetailResponse> getHearingAidDetail(@PathVariable Long productId) {
		return DefaultRes.build(productService.getProductDetailInfo(productId));
	}


	@PostMapping(value = "", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "상품 등록")
	public ResponseEntity<Map<String, Object>> addProduct(
			@Valid @RequestPart ProductRequest req,
			@RequestPart(required = false) List<MultipartFile> files,
			@RequestParam int userId
	) {

		Long productId = productService.addProduct(req, files, userId);
		return DefaultRes.buildCreateMsg(Map.of("id", productId));
	}

	@PutMapping(value = "/{productId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "상품 수정")
	public ResponseEntity<Map<String, Object>> updateProduct(
			@PathVariable Long productId,
			@Valid @RequestPart ProductRequest req,
			@RequestPart(required = false) List<MultipartFile> files,
			@RequestParam int userId
	) {
		Long updatedProductId = productService.updateProduct(productId, req, files, userId);
		return DefaultRes.buildUpdateMsg(Map.of("id", updatedProductId));
	}

	@PutMapping("/{productId}/disable")
	@Operation(summary = "상품 삭제")
	public ResponseEntity<Map<String, Object>> deleteProduct(@PathVariable Long productId) {
		productService.removeProduct(productId);
		return DefaultRes.buildUpdateMsg(Map.of("id", productId));
	}

	@PutMapping("/disable")
	@Operation(summary = "상품 여러 개 삭제", description = "여러 상품을 한 번에 삭제 상태로 변경.")
	public ResponseEntity<Map<String, Object>> disableProducts(@RequestBody List<Long> productIds) {
		productService.removeProducts(productIds);
		return DefaultRes.buildUpdateMsg(Map.of("disabledCount", productIds.size()));
	}

	@GetMapping("/incomingHistory")
	@Operation(summary = "상품 입고 내역 조회")
	public ResponseEntity<IncomingHistoryResponse> getIncomingHistoryByProduct(@ParameterObject
	IncomingHistoryReq req) {
		return DefaultRes.build(incomingService.getIncomingHistoryByProduct(req));
	}

	@GetMapping("/saleHistory")
	@Operation(summary = "상품 판매 내역 조회")
	public ResponseEntity<SaleHistoryResponse> getSaleHistoryByProduct(SaleHistoryReq req) {
		return DefaultRes.build(productService.getSaleHistoryByProduct(req));
	}


	@GetMapping(value = "/excel/download/hq", produces = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
	@Operation(summary = "상품 데이터 엑셀 다운로드")
	public ResponseEntity<byte[]> downloadProductDataAsExcelHQ(
			@AuthenticationPrincipal User user,
			@RequestParam(required = false) Integer franchiseId,
			@RequestParam(required = false) Integer categoryId,
			@RequestParam(required = false) Integer manufacturerId,
			@RequestParam(required = false) Integer platformId,
			@RequestParam(required = false) String typeValue,
			@RequestParam(required = false) String outputValue,
			@RequestParam(required = false) String productName,
			@RequestParam(required = false) String serialNumber,
			@RequestParam(required = false) Boolean isPromotion,
			@RequestParam(required = false) Boolean isSubsidy,
			@Schema(description = "보유 보청기 추가 - 새 보청기 등록 - 상품 목록에서 사용하는 파라미터") @RequestParam(required =
					false) String manufacturerName,
			@RequestParam(required = false) String chargingType
	) {


		byte[] excel = productService.getProductExcel(user, franchiseId, categoryId, manufacturerId,
				platformId,
				typeValue, outputValue, productName, serialNumber, isPromotion, isSubsidy,
				manufacturerName, chargingType);
		String filename = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("상품목록");
		return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, filename);

	}

    @PostMapping(value = "/excel/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "상품 데이터 엑셀 업로드")
    public ResponseEntity uploadExcel(@RequestParam("file") MultipartFile file){
        Map<String, Object> result = productExcelUploaderService.uploadExcel(file);
        return DefaultRes.build(result, "업로드 완료");
    }
    
    @GetMapping("/excel/download")
    @Operation(summary = "상품 데이터 엑셀 다운로드 (현재 데이터)")
    public ResponseEntity<byte[]> downloadProductsExcel() {
        try {
            byte[] excel = productExcelDownloadService.downloadProductsAsExcel();
            String filename = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("상품데이터");
            return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, filename);
        } catch (Exception e) {
            log.error("Failed to download products Excel", e);
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    @GetMapping("/excel/template")
    @Operation(summary = "상품 데이터 엑셀 템플릿 다운로드 (빈 양식)")
    public ResponseEntity<byte[]> downloadExcelTemplate() {
        try {
            byte[] excel = productExcelDownloadService.downloadEmptyTemplate();
            String filename = "sample/상품데이터양식.xlsx";
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDisposition(ContentDisposition.builder("attachment")
                    .filename(filename)
                    .build());
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            
            return new ResponseEntity<>(excel, headers, HttpStatus.OK);
        } catch (Exception e) {
            log.error("Failed to download Excel template", e);
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

}
