package com.hanahearing.statement.service;

import static com.hanahearing.common.utils.DateUtils.getDateOfCurrentMonthOfDay;
import static com.hanahearing.common.utils.DateUtils.getDateOfCurrentMonthOfDayAsString;
import static com.hanahearing.common.utils.DateUtils.getDateTimeOfCurrentMonthOfDay;

import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.Orders;
import com.hanahearing.domain.OrdersItem;
import com.hanahearing.domain.TransactionStatement;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.domain.TransactionStatementHeader;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.statement.dto.SearchStatementHeaderData;
import com.hanahearing.statement.dto.TransactionStatementMonthData;
import com.hanahearing.statement.dto.TransactionStatementPartData;
import com.hanahearing.statement.dto.TransactionStatementSimpleData;
import com.hanahearing.statement.dto.req.FindTransactionStatementReq;
import com.hanahearing.statement.dto.res.FindTransactionStatementRes;
import com.hanahearing.statement.mapper.StatementMapper;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.imageio.ImageIO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JRPrintPage;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.export.JRGraphics2DExporter;
import net.sf.jasperreports.engine.export.ooxml.JRXlsxExporter;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleGraphics2DExporterConfiguration;
import net.sf.jasperreports.export.SimpleGraphics2DExporterOutput;
import net.sf.jasperreports.export.SimpleGraphics2DReportConfiguration;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;
import net.sf.jasperreports.export.SimpleXlsxReportConfiguration;
import net.sf.jasperreports.pdf.JRPdfExporter;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.rendering.PDFRenderer;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class StatementService {

	private final FranchiseMapper franchiseMapper;

	// TODO : 후입금 시에도, 거래명세서가 필요한 지 확인 후 필요하다면 후입금 시에도 거래명세서 생성하도록 로직 수정 필요

	// NOTE : 거래명세서 발행 날짜는 고정
	// NOTE : 거래명세서에 S/N항목 삭제, 수량이 여러개 일 때 시리얼 넘버를 박을 수 없으며 주문 당시에는 시리얼 넘버 데이터가 없음
	// NOTE : 보청기의 경우 세액 0, 보청기 이외의 과세품목의 경우 부가세 10%

	Integer ISSUE_DATE = 1;

	private final StatementMapper statementMapper;

//    @Transactional
//    public void test1(Long ordersId){
//        Orders orders = ordersMapper.GetOrdersById(ordersId);
//        List<OrdersItem> ordersItemList = ordersMapper.findOrdersItemByOrdersId(ordersId);
//
//        for(OrdersItem ordersItem : ordersItemList){
//            createTransactionStatementForOrders(orders, ordersItem);
//        }
//    }

	@Transactional
	public void createTransactionStatementForOrders(Orders orders, OrdersItem ordersItem) {
		LocalDate thisMonthDate = getDateOfCurrentMonthOfDay(ISSUE_DATE);
		SearchStatementHeaderData searchStatementHeaderData = new SearchStatementHeaderData(
				thisMonthDate.getYear(), thisMonthDate.getMonthValue(), orders.getFranchiseId());
		TransactionStatementHeader transactionStatementHeader = statementMapper.getTransactionStatementHeaderByYearAndMonthAndFranchiseId(
				searchStatementHeaderData);

		if (transactionStatementHeader == null) {
			transactionStatementHeader = new TransactionStatementHeader(thisMonthDate.getYear(),
					thisMonthDate.getMonthValue(), orders.getFranchiseId(),
					getDateOfCurrentMonthOfDayAsString(ISSUE_DATE),
					getDateTimeOfCurrentMonthOfDay(ISSUE_DATE), 1);
			statementMapper.createTransactionStatementHeader(transactionStatementHeader);
		}

		TransactionStatement transactionStatement = new TransactionStatement(
				ordersItem.getOrdersItemId(), transactionStatementHeader.getTransactionStatementHeaderId());
		statementMapper.createTransactionStatement(transactionStatement);

	}

	@Transactional(readOnly = true)
	public TransactionStatementMonthData getTransactionStatementData(
			Integer transactionStatementHeaderId) {
		TransactionStatementHeader transactionStatementHeader = statementMapper.getTransactionStatementHeaderById(
				transactionStatementHeaderId);
		Franchise franchise = franchiseMapper.getFranchiseDetail(
				transactionStatementHeader.getFranchiseId());
		TransactionStatementBasic transactionStatementBasic = statementMapper.getTransactionStatementBasicById(
				transactionStatementHeader.getTransactionStatementBasicId());
		List<TransactionStatementPartData> transactionStatementPartDataList = statementMapper.getTransactionStatementPartDataByTransactionStatementHeaderId(
				transactionStatementHeaderId);
		TransactionStatementPartData.setAdditionalData(transactionStatementPartDataList);

		return TransactionStatementMonthData.fromData(transactionStatementHeader, franchise,
				transactionStatementBasic, transactionStatementPartDataList);
	}

	@Transactional(readOnly = true)
	public FindTransactionStatementRes findTransactionStatement(FindTransactionStatementReq req) {
		List<TransactionStatementSimpleData> transactionStatementSimpleDataList = statementMapper.findTransactionStatementSimpleDataList(
				req);
		int totalCount = statementMapper.findTransactionStatementSimpleDataListCount(req);

		return FindTransactionStatementRes.fromData(req, transactionStatementSimpleDataList,
				totalCount);
	}

	@Transactional
	public ResponseEntity<List<byte[]>> previewTransactionStatement(
			Integer transactionStatementHeaderId) {
		try {
			JasperPrint jasperPrint = getStatementJasperPrint(transactionStatementHeaderId);

			List<byte[]> imageBytesList = new ArrayList<>();

			for (int pageIndex = 0; pageIndex < jasperPrint.getPages().size(); pageIndex++) {
				int width = jasperPrint.getPageWidth() * 2;
				int height = (jasperPrint.getPageHeight() - 100) * 2;

				BufferedImage image = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
				Graphics2D g2 = image.createGraphics();
				g2.setColor(Color.WHITE);
				g2.fillRect(0, 0, width, height);

				JRGraphics2DExporter exporter = new JRGraphics2DExporter();

				SimpleGraphics2DReportConfiguration config = new SimpleGraphics2DReportConfiguration();
				config.setPageIndex(pageIndex);
				config.setZoomRatio(2F);

				exporter.setConfiguration(config);
				exporter.setExporterInput(new SimpleExporterInput(jasperPrint));

				SimpleGraphics2DExporterOutput sg2deo = new SimpleGraphics2DExporterOutput();
				sg2deo.setGraphics2D(g2);
				exporter.setExporterOutput(sg2deo);
				exporter.exportReport();

				try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
					ImageIO.write(image, "png", baos);
					imageBytesList.add(baos.toByteArray());
				}
			}

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("거래명세서_"+currentDate+".pdf", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.body(imageBytesList);
		} catch (IOException | JRException e) {
			throw new RuntimeException(e);
		}
	}

	@Transactional
	public ResponseEntity<byte[]> downloadTransactionStatement(
			Integer transactionStatementHeaderId) {
		try {
			JasperPrint jasperPrint = getStatementJasperPrint(transactionStatementHeaderId);

			ByteArrayOutputStream baos = new ByteArrayOutputStream();

			JRXlsxExporter exporter = new JRXlsxExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(baos));

			SimpleXlsxReportConfiguration configuration = new SimpleXlsxReportConfiguration();
			configuration.setOnePagePerSheet(false);
			configuration.setDetectCellType(true);
			configuration.setCollapseRowSpan(false);
			configuration.setIgnoreGraphics(false); // 필요시 true로 설정
			exporter.setConfiguration(configuration);

			exporter.exportReport();

			byte[] excelBytes = baos.toByteArray();

			String currentDate = new SimpleDateFormat("yyyy_MM_dd").format(new Date());
			String filename = URLEncoder.encode("거래명세서_"+currentDate+".xlsx", StandardCharsets.UTF_8)
					.replaceAll("\\+", "%20");

			String contentDisposition = "inline; filename*=UTF-8''" + filename;

			return ResponseEntity.ok()
					.header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition)
					.contentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
					.body(excelBytes);
		} catch (JRException e) {
			throw new RuntimeException(e);
		}
	}

	@Transactional
	public JasperPrint getStatementJasperPrint(Integer transactionStatementHeaderId){
		try (InputStream jasperStream = new ClassPathResource(
				"reports/transaction_statement.jrxml").getInputStream()) {
			JasperReport jasperReport = JasperCompileManager.compileReport(jasperStream);
			TransactionStatementMonthData data =
					getTransactionStatementData(transactionStatementHeaderId);

			Map<String, Object> parameters = new HashMap<>();

			parameters.put("transactionStatementPartDataList",
					new JRBeanCollectionDataSource(data.getTransactionStatementPartDataList()));
			parameters.put("documentSerialNo", data.getDocumentSerialNo());
			parameters.put("franchiseName", data.getFranchiseName());
			parameters.put("currentDateTime", data.getCurrentDateTime());
			parameters.put("currentDateTimeString", data.getCurrentDateTimeString());
			parameters.put("businessNumber", data.getBusinessNumber());
			parameters.put("companyName", data.getCompanyName());
			parameters.put("representativeName", data.getRepresentativeName());
			parameters.put("companyAddress", data.getCompanyAddress());
			parameters.put("businessType", data.getBusinessType());
			parameters.put("businessItem", data.getBusinessItem());
			parameters.put("managerName", data.getManagerName());
			parameters.put("connectNo", data.getConnectNo());
			parameters.put("totalAmountKrString", data.getTotalAmountKrString());
			parameters.put("totalAmountString", data.getTotalAmountString());
			parameters.put("purchaseUnitPriceSum", data.getPurchaseUnitPriceSum());
			parameters.put("supplyTotalPriceSum", data.getSupplyTotalPriceSum());
			parameters.put("taxTotalPriceSum", data.getTaxTotalPriceSum());
			parameters.put("remark", data.getRemark());

			return JasperFillManager.fillReport(jasperReport, parameters,
					new JREmptyDataSource());
		}  catch (IOException | JRException e) {
			throw new RuntimeException(e);
		}
	}
}
