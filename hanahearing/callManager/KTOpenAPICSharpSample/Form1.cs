using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Windows.Forms;
using System.Reflection;
using System.Runtime.InteropServices;
using KTPCBizLib;

namespace KTOpenAPICSharpSample
{
    public partial class OpenAPI : Form
    {
        protected bool bLogin = false;
        protected bool bAlreayLogined = false;
        protected string strCONCaller = "";
        protected bool bCONCalling = false;

        public OpenAPI()
        {
            InitializeComponent();

            textAuthKey.Text = "인증키 입력";
            textUserID.Text = "아이디 입력";
            textUserPW.Text = "패스워드 입력";
            textServerType.Text = "0";

            textCalleeNumber.Text = "";

            comboMemoType.Items.Add("개인통화메모");
            comboMemoType.Items.Add("공유통화메모");
            comboMemoType.SelectedIndex = 1;

            comboGrouptype.Items.Add("개인주소록그룹");
            comboGrouptype.Items.Add("공유주소록그룹");
            comboGrouptype.SelectedIndex = 1;

            comboCallType.Items.Add("전체");
            comboCallType.Items.Add("발신");
            comboCallType.Items.Add("수신");
            comboCallType.Items.Add("부재중");
            comboCallType.Items.Add("실패");
            comboCallType.Items.Add("예약전송");
            comboCallType.Items.Add("핸드폰");
            comboCallType.SelectedIndex = 0;

            comboSmsType.Items.Add("전체");
            comboSmsType.Items.Add("발신");
            comboSmsType.Items.Add("수신");
            comboSmsType.Items.Add("부재중");
            comboSmsType.Items.Add("실패");
            comboSmsType.Items.Add("예약전송");
            comboSmsType.Items.Add("핸드폰");
            comboSmsType.SelectedIndex = 0;

            comboAdBirthdaytype.Items.Add("음력");
            comboAdBirthdaytype.Items.Add("양력");
            comboAdBirthdaytype.SelectedIndex = 1;

            comboAdType.Items.Add("개인 주소록 사용자");
            comboAdType.Items.Add("공유 주소록 사용자");
            comboAdType.SelectedIndex = 1;

            cbState.SelectedIndex = 0;

        }

        /// <summary>
        /// 로그인
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnLogin_Click(object sender, EventArgs e)
        {
            if (textAuthKey.TextLength == 0 ||
                textUserID.TextLength == 0 ||
                textUserPW.TextLength == 0 ||
                textServerType.TextLength == 0 )
            {
                MessageBox.Show("로그인에 필요한 정보가 충분치 않습니다.");
                return;
            }

            int nLoginResult = axKTPCBizX1.Login(Convert.ToInt32(textServerType.Text), 
                                                textAuthKey.Text, 
                                                textUserID.Text, 
                                                textUserPW.Text);
                                

            switch (nLoginResult)
            {
                case 200 :
                    textConnectState.Text = "접속 요청 성공";
                    break;
                case 301 :
                    textConnectState.Text = "다른 위치에서 로그인 중";
                    bAlreayLogined = true;
                    break;
                case 401 :
                    textConnectState.Text = "미등록 아이디로 로그인 요청";
                    break;
                case 402 :
                    textConnectState.Text = "비밀번호 오류 횟수 초과(5회)";
                    break;
                case 403 :
                    textConnectState.Text = "임시비밀번호 로그인";
                    break;
                case 405 :
                    textConnectState.Text = "비밀번호 오류";
                    break;
                case 407 :
                    textConnectState.Text = "접속 IP 오류";
                    break;
                case 408 :
                    textConnectState.Text = "미등록 PC";
                    break;
                case 1000 :
                    textConnectState.Text = "이미 로그인 중";
                    break;
                case 1001 :
                    textConnectState.Text = "서버 타입 에러";
                    break;
                case 1502 :
                    textConnectState.Text = "협정 만료일이 지났음";
                    break;
                case 1503 :
                    textConnectState.Text = "인증키 유효기간이 지났음";
                    break;
                case 1504:
                    textConnectState.Text = "인증키 비활성";
                    break;
                case 1505 :
                    textConnectState.Text = "인증키 타입이 틀림";
                    break;
                case 1506 :
                    textConnectState.Text = "개발 서버이나 상용 인증키, 상용 Flag일 경우";
                    break;
                case 1507 :
                    textConnectState.Text = "상용 서버이나 개발 인증키, 개발 Flag일 경우";
                    break;
                case 1700 :
                    textConnectState.Text = "API 환경 정보 얻지 못함(실행되는 경로)";
                    break;
                case 1701 :
                    textConnectState.Text = "KTA_API.dat/KTD_API.dat 등의 data 파일 초기화 에러, 파일이 존재해야 함";
                    break;
                case 1702 :
                    textConnectState.Text = "PC 메모리 부족(API 생성 에러)";
                    break;
                case 0 :
                default :
                    textConnectState.Text = "기타 요청 실패";
                    break;
            }
        }

        /// <summary>
        /// 중복 로그인 기존 PC 로그아웃 시키기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnLoginKickOut_Click(object sender, EventArgs e)
        {
            if (bAlreayLogined)
            {
                switch (axKTPCBizX1.LoginKickOut())
                {
                    case 0 :
                        textConnectState.Text = "중복 로그인 상태가 아님";
                        break;
                    case 200 :
                        textConnectState.Text = "기존 사용자 로그아웃 성공";
                        break;
                }
            }            
        }

        /// <summary>
        /// 로그 아웃
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnLogout_Click(object sender, EventArgs e)
        {
            if (bLogin)
            {
                axKTPCBizX1.Logout();
            }
        }

        /// <summary>
        /// 사용 전화 리스트 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnPhoneList_Click(object sender, EventArgs e)
        {
            if (bLogin)
            {
                GetPhoneList();
            }
        }

        /// <summary>
        /// 전화 번호 추가 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnRecvPhoneAdd_Click(object sender, EventArgs e)
        {
            if (bLogin)
            {
                switch (axKTPCBizX1.SetRecvPhone(textRecvPhoneNum.Text) )
                {
                     case 0 :
                        MessageBox.Show("기타 오류");
                        break;
                    case 200 :
                        GetRecvPhoneList();    
                        break;
                    case 2000 :
                        MessageBox.Show("로그인 되어 있지 않음" );
                        break;
                    case 3001 :
                        MessageBox.Show("수신번호 오류(자리수)" );
                        break;
                    case 4005 :
                        MessageBox.Show("수신번호 오류" );
                        break;
                    case 4004 :
                        MessageBox.Show("수신번호 개수 오류(최대 32)" );
                        break;
                }
            }
        }

        /// <summary>
        /// 전화번호 삭제
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnRecvPhoneDel_Click(object sender, EventArgs e)
        {
            if (bLogin)
            {
                switch(axKTPCBizX1.RemoveRecvPhone(textRecvPhoneNum.Text))
                {
                    case 0 :
                        MessageBox.Show("기타 오류");
                        break;
                    case 200 :
                        GetRecvPhoneList();    
                        break;
                    case 2000 :
                        MessageBox.Show("로그인 되어 있지 않음" );
                        break;
                    case 4004 :
                        MessageBox.Show("수신번호 개수 오류(최대 32)" );
                        break;
                }
            }
        }

        /// <summary>
        /// 전화 번호 모두 삭제
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnRecvPhoneAllDelete_Click(object sender, EventArgs e)
        {
            if (bLogin)
            {
                switch (axKTPCBizX1.RemoveAllRecvPhone())
                {
                     case 0 :
                        MessageBox.Show("기타 오류");
                        break;
                    case 200 :
                        GetRecvPhoneList();    
                        break;
                    case 2000 :
                        MessageBox.Show("로그인 되어 있지 않음" );
                        break;
                }
            }
        }

        /// <summary>
        /// 현재 전화 번호 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetRecvPhone_Click(object sender, EventArgs e)
        {
            if (bLogin)
            {
                GetRecvPhoneList();
            }
        }

        /// <summary>
        /// 전화 걸기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnSendCTC_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textCalleeNumber.TextLength < 8)
            {
                MessageBox.Show("전화번호를 입력해 주세요");
                return;
            }

            string strSelectedCaller = comboSendCallNum.SelectedItem.ToString();

            if (strSelectedCaller.Length < 8)
            {
                MessageBox.Show("전화걸기를 할 번호가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.SendCTC(strSelectedCaller, textCalleeNumber.Text))
            {
                case 200 :
                    break;
                case 2000:
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 3000:
                    MessageBox.Show("수신/발신 번호가 동일");
                    break;
                case 4004:
                    MessageBox.Show("전화걸기를 할 수 있는 전화번호가 아님");
                    break;
                case 4101:
                    MessageBox.Show("핸드폰에 전화를 걸 권한이 없음");
                    break;
                case 4102:
                    MessageBox.Show("국제전화를 걸 권한이 없음");
                    break;
                case 4103:
                    MessageBox.Show("시내전화를 걸 권한이 없음");
                    break;
                case 4104:
                    MessageBox.Show("시외 전화를 걸 권한이 없음");
                    break;
            }
        }

        /// <summary>
        /// 환경 설정 보기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnSetMyInfo_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            axKTPCBizX1.SetMyInfo();
        }

        /// <summary>
        /// 다자 통화 요청
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnSendCON_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            string strSelectedCaller = comboSendCallNum.SelectedItem.ToString();

            if (strSelectedCaller.Length < 8)
            {
                MessageBox.Show("전화걸기를 할 번호가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.SendCON(strSelectedCaller))
            {
                case 200:
                    break;
                case 2000:
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 3000:
                    MessageBox.Show("수신/발신 번호가 동일");
                    break;
                case 4004:
                    MessageBox.Show("전화걸기를 할 수 있는 전화번호가 아님");
                    break;
                case 4101:
                    MessageBox.Show("핸드폰에 전화를 걸 권한이 없음");
                    break;
                case 4102:
                    MessageBox.Show("국제전화를 걸 권한이 없음");
                    break;
                case 4103:
                    MessageBox.Show("시내전화를 걸 권한이 없음");
                    break;
                case 4104 :
                    MessageBox.Show("시외 전화를 걸 권한이 없음");
                    break;
                default :
                    MessageBox.Show("서버 요청 실패");
                    break;
            }
        }

        /// <summary>
        /// 다자 통화 사용자 추가 요청
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnSendCONAddUser_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textCalleeNumber.TextLength < 8)
            {
                MessageBox.Show("전화번호를 입력해 주세요");
                return;
            }

            if (textCONDBID.TextLength == 0)
            {
                MessageBox.Show("방일련번호가 없습니다.");
                return;
            }

            string strSelectedCaller = comboSendCallNum.SelectedItem.ToString();

            switch (axKTPCBizX1.SendCONAddUser(textCONDBID.Text, strSelectedCaller, textCalleeNumber.Text))
            {
                case 200:
                    break;
                case 2000:
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 3000:
                    MessageBox.Show("수신/발신 번호가 동일");
                    break;
                case 3001:
                    MessageBox.Show("수신 전화번호 길이가 8자 이하");
                    break;
                case 4002 :
                    MessageBox.Show("서비스에 등록되지 않은 전화번호");
                    break;
                case 4004:
                    MessageBox.Show("전화걸기를 할 수 있는 전화번호가 아님");
                    break;
                case 4101:
                    MessageBox.Show("핸드폰에 전화를 걸 권한이 없음");
                    break;
                case 4102:
                    MessageBox.Show("국제전화를 걸 권한이 없음");
                    break;
                case 4103:
                    MessageBox.Show("시내전화를 걸 권한이 없음");
                    break;
                case 4104:
                    MessageBox.Show("시외 전화를 걸 권한이 없음");
                    break;
                default:
                    MessageBox.Show("기타 오류");
                    break;
            }
        }

        /// <summary>
        /// 다자 통화 사용자 삭제 요청
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnSendCONDelUser_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textCalleeNumber.TextLength < 8)
            {
                MessageBox.Show("전화번호를 입력해 주세요");
                return;
            }

            string strSelectedCaller = comboSendCallNum.SelectedItem.ToString();

            switch (axKTPCBizX1.SendCONKickOutUser(textCONDBID.Text, strSelectedCaller, textCalleeNumber.Text))
            {
                case 200:
                    break;
                case 2000:
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 3000:
                    MessageBox.Show("수신/발신 번호가 동일");
                    break;
                case 4004:
                    MessageBox.Show("전화걸기를 할 수 있는 전화번호가 아님");
                    break;
                case 4101:
                    MessageBox.Show("핸드폰에 전화를 걸 권한이 없음");
                    break;
                case 4102:
                    MessageBox.Show("국제전화를 걸 권한이 없음");
                    break;
                case 4103:
                    MessageBox.Show("시내전화를 걸 권한이 없음");
                    break;
                case 4104:
                    MessageBox.Show("시외 전화를 걸 권한이 없음");
                    break;
            }
        }

        /// <summary>
        /// 단문 문자 전송 요청
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnSendSMS_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            string strSelectedCaller = comboSMSCallNum.SelectedItem.ToString();
            string strDisplay = strSelectedCaller;

            if (strSelectedCaller.Length < 8)
            {
                MessageBox.Show("전화걸기를 할 번호가 없습니다.");
                return;
            }

            if( textDisplayNum.Text.Length != 0 )
            {
                strDisplay = textDisplayNum.Text;
            }

            if (textSMSMsg.Text.Length == 0)
            {
                MessageBox.Show("문자내용이 없습니다.");
                return;
            }

            switch (axKTPCBizX1.SendSMS(strSelectedCaller, strDisplay, textSMSMsg.Text))
            {
                case 200 :
                    break;
                case 2000 :
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 4001 :
                    MessageBox.Show("수신번호 없음");
                    break;
                case 4003 :
                    MessageBox.Show("메시지 없음");
                    break;
                case 4004 :
                    MessageBox.Show("SMS 발신 한도 초과");
                    break;
                case 4005 :
                    MessageBox.Show("발신번호 오류");
                    break;
                case 4006 :
                    MessageBox.Show("메시지 길이 오류(최대 80bytes");
                    break;
                case 0:
                default :
                    MessageBox.Show("문자 전송 서버 요청 실패");
                    break;
            }
        }

        /// <summary>
        /// 예약 문자 전송
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnSendReserveSMS_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            string strSelectedCaller = comboSMSCallNum.SelectedItem.ToString();
            string strDisplay = strSelectedCaller;

            if (strSelectedCaller.Length < 8)
            {
                MessageBox.Show("전화걸기를 할 번호가 없습니다.");
                return;
            }

            if (textDisplayNum.Text.Length != 0)
            {
                strDisplay = textDisplayNum.Text;
            }

            if (textSMSMsg.Text.Length == 0)
            {
                MessageBox.Show("문자내용이 없습니다.");
                return;
            }

            if (textReserveTime.Text.Length != 12)
            {
                MessageBox.Show("전송날짜에 오류가 있습니다.(YYYYMMDDhhmm 형태)");
                return;
            }

            textReserveSMSSeqno.Text = axKTPCBizX1.SendReserveSMS(strSelectedCaller, strDisplay, textSMSMsg.Text, textReserveTime.Text);

            if (textReserveSMSSeqno.Text == "0")
            {
                MessageBox.Show("전송 요청 실패");
            }
        }

        /// <summary>
        /// 예약 문자 수정 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnEditReserveSMS_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            string strSelectedCaller = comboSMSCallNum.SelectedItem.ToString();
            string strDisplay = strSelectedCaller;

            if (strSelectedCaller.Length < 8)
            {
                MessageBox.Show("전화걸기를 할 번호가 없습니다.");
                return;
            }

            if (textDisplayNum.Text.Length != 0)
            {
                strDisplay = textDisplayNum.Text;
            }

            if (textSMSMsg.Text.Length == 0)
            {
                MessageBox.Show("문자내용이 없습니다.");
                return;
            }

            if (textReserveTime.Text.Length != 12)
            {
                MessageBox.Show("전송날짜에 오류가 있습니다.(YYYYMMDDhhmm 형태)");
                return;
            }

            if (textReserveSMSSeqno.Text.Length == 0)
            {
                MessageBox.Show("예약 일련번호가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.EditReserveSMS(strSelectedCaller, textReserveSMSSeqno.Text, textSMSMsg.Text, textReserveTime.Text))
            {
                case 200:
                    MessageBox.Show("요청 성공");
                    break;
                case 2000:
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 4200:
                    MessageBox.Show("문자 보낼 시간 포맷이 잘못됨");
                    break;
                case 4201:
                    MessageBox.Show("문자 보낼 시간이 이전이거나, 1년 이상 뒤 시간이 지정됨");
                    break;
                case 0:
                default:
                    MessageBox.Show("서버 요청 실패");
                    break;
            }
        }

        /// <summary>
        /// 예약 문자 취소 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnCancelReserveSMS_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            string strSelectedCaller = comboSMSCallNum.SelectedItem.ToString();
            string strDisplay = strSelectedCaller;

            if (strSelectedCaller.Length < 8)
            {
                MessageBox.Show("전화걸기를 할 번호가 없습니다.");
                return;
            }

            if (textReserveSMSSeqno.Text.Length == 0)
            {
                MessageBox.Show("예약 일련번호가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.CancelReserveSMS(strSelectedCaller, textReserveSMSSeqno.Text))
            {
                case 200:
                    MessageBox.Show("요청 성공");
                    break;
                case 2000:
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                default:
                    MessageBox.Show("서버 요청 실패");
                    break;
            }
        }

        /// <summary>
        /// 신규 통화 메모 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnNewMemo_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textClDBID.TextLength == 0)
            {
                MessageBox.Show("통화 내역 일련번호가 없습니다.");
                return;
            }

            if (textCallName.TextLength == 0 && textProgGroup.TextLength == 0 && textCallGroup.TextLength == 0 && textMemo.TextLength == 0)
            {
                MessageBox.Show("통화 메모 정보가 부족합니다.");
                return;
            }

            textCmSeqno.Text = axKTPCBizX1.NewCallMemo((short)(comboMemoType.SelectedIndex + 1), textClDBID.Text, textCallName.Text, textCallGroup.Text, textProgGroup.Text, textMemo.Text);

            if (textCmSeqno.Text == "0" )
            {
                MessageBox.Show("통화 메모 등록에 실패하였습니다.");
            }
        }

        /// <summary>
        /// 통화 메모 수정하기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnEditCallMemo_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textClDBID.TextLength == 0)
            {
                MessageBox.Show("통화 내역 일련번호가 없습니다.");
                return;
            }

            if (textCmSeqno.TextLength == 0)
            {
                MessageBox.Show("통화 메모 일련번호가 없습니다.");
                return;
            }

            if (textCallName.TextLength == 0 && textProgGroup.TextLength == 0 && textCallGroup.TextLength == 0 && textMemo.TextLength == 0)
            {
                MessageBox.Show("통화 메모 정보가 부족합니다.");
                return;
            }

            switch (axKTPCBizX1.EditCallMemo((short)(comboMemoType.SelectedIndex + 1), textCmSeqno.Text, textCallName.Text, textCallGroup.Text, textProgGroup.Text, textMemo.Text))
            {
                case 200 :
                    MessageBox.Show("통화 메모 수정 요청이 성공.");
                    break;
                case 2000 :
                    MessageBox.Show("로그인이 되어 있지 않음");
                    break;
                case 4300 :
                    MessageBox.Show("통화 메모 이름 길이가 30 byte를 초과");
                    break;
                case 4301 :
                    MessageBox.Show("통화 메모 길이가 256 byte를 초과");
                    break;
                default :
                    MessageBox.Show("통화 메모 수정 서버 요청 실패");
                    break;
            }
        }

        /// <summary>
        /// 통화 메모 삭제하기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnDelCallMemo_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textClDBID.TextLength == 0)
            {
                MessageBox.Show("통화 내역 일련번호가 없습니다.");
                return;
            }

            if (textCmSeqno.TextLength == 0)
            {
                MessageBox.Show("통화 메모 일련번호가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.DelCallMemo((short)(comboMemoType.SelectedIndex + 1), textCmSeqno.Text))
            {
                case 200:
                    MessageBox.Show("통화 메모 삭제 요청이 성공.");
                    break;
                case 2000:
                    MessageBox.Show("로그인이 되어 있지 않음");
                    break;
                case 4300:
                    MessageBox.Show("통화 메모 이름 길이가 30 byte를 초과");
                    break;
                case 4301:
                    MessageBox.Show("통화 메모 길이가 256 byte를 초과");
                    break;
                default:
                    MessageBox.Show("통화 메모 삭제 서버 요청 실패");
                    break;
            }
        }

        /// <summary>
        /// 통화 메모 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetCallMemo_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textClDBID.TextLength == 0)
            {
                MessageBox.Show("통화 내역 일련번호가 없습니다.");
                return;
            }

            if (textCmSeqno.TextLength == 0)
            {
                MessageBox.Show("통화 메모 일련번호가 없습니다.");
                return;
            }

            object oCmMemo = axKTPCBizX1.GetCallmemo((short)(comboMemoType.SelectedIndex + 1), textCmSeqno.Text);

            if (oCmMemo != null && oCmMemo.GetType().IsCOMObject )
            {
                IKTDCallMemo iKTDCallMemo = oCmMemo as IKTDCallMemo;

                if (iKTDCallMemo != null)
                {
                    comboMemoType.SelectedIndex = iKTDCallMemo.Type - 1;
                    textClDBID.Text = iKTDCallMemo.CLDBID;
                    textProgGroup.Text = iKTDCallMemo.ProgGroup;
                    textCallName.Text = iKTDCallMemo.CallName;
                    textCallGroup.Text = iKTDCallMemo.MemoGroup;
                    textMemo.Text = iKTDCallMemo.Memo;
                }
            }
        }

        /// <summary>
        /// 통화 메모 리스트 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetCallMemoList_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textCmIndex.TextLength == 0 || textMemoCount.TextLength == 0)
            {
                MessageBox.Show("통화 메모 가져올 리스트 정보를 입력하세요");
                return;
            }

            object oCallMemoList = axKTPCBizX1.GetCallMemoList((short)(comboMemoType.SelectedIndex + 1), Convert.ToInt32(textCmIndex.Text), Convert.ToInt32(textMemoCount.Text));
            
            if (oCallMemoList == null)
            {
                MessageBox.Show("통화 메모가 존재하지 않습니다.");
                return;
            }

            Array arrCallMemoList = (Array)oCallMemoList;

            if( arrCallMemoList == null )
            {
                MessageBox.Show("통화 메모가 존재하지 않습니다.");
                return;
            }

            dataGridCallMemo.Rows.Clear();
            for( int i = 0; i < arrCallMemoList.Length; i++ )
            {
                object oKTDCallMemo = arrCallMemoList.GetValue(i);

                if (oKTDCallMemo == null || !oKTDCallMemo.GetType().IsCOMObject)
                {
                    continue;
                }

                IKTDCallMemo iKTDCallMemo = oKTDCallMemo as IKTDCallMemo;

                if (iKTDCallMemo != null)
                {
                    string [] colRow = new string[10];

                    colRow[0] = iKTDCallMemo.CLDBID;
                    colRow[1] = iKTDCallMemo.DBID;
                    colRow[2] = iKTDCallMemo.Caller;
                    colRow[3] = iKTDCallMemo.CallName;
                    colRow[4] = iKTDCallMemo.Callee;
                    colRow[5] = iKTDCallMemo.MemoGroup;
                    colRow[6] = iKTDCallMemo.ProgGroup;
                    colRow[7] = iKTDCallMemo.Memo;
                    colRow[8] = iKTDCallMemo.IDate;
                    colRow[9] = iKTDCallMemo.UDate;

                    dataGridCallMemo.Rows.Add(colRow);
                }
            }
        }

        /// <summary>
        /// 통화 메모 수
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetCallMemoCount_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            int nCallMemoCount = 0;

            nCallMemoCount = axKTPCBizX1.GetCallMemoCount( (short)( comboMemoType.SelectedIndex + 1 ));
            textMemoCount.Text = Convert.ToString( nCallMemoCount );
        }

        /// <summary>
        /// 통화 내역 리스트 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnCallList_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textCallIndex.TextLength == 0 || textCallCount.TextLength == 0)
            {
                MessageBox.Show("통화 내역 가져올 리스트 정보를 입력하세요");
                return;
            }

            object oCallList = axKTPCBizX1.GetCallListEx((short)(comboCallType.SelectedIndex + 1), Convert.ToInt32(textCallIndex.Text), Convert.ToInt32(textCallCount.Text));

            if (oCallList == null)
            {
                MessageBox.Show("통화 내역이 존재하지 않습니다.");
                return;
            }

            Array arrCallList = (Array)oCallList;

            if (arrCallList == null)
            {
                MessageBox.Show("통화 내역이 존재하지 않습니다.");
                return;
            }

            dataGridCallList.Rows.Clear();

            for (int i = 0; i < arrCallList.Length; i++)
            {
                object oKTDCallData = arrCallList.GetValue(i);

                if (oKTDCallData == null || !oKTDCallData.GetType().IsCOMObject)
                {
                    continue;
                }

                IKTDCallDataEx iKTDCallData = oKTDCallData as IKTDCallDataEx;
                
                if (iKTDCallData != null)
                {
                    string Kind = "";

                    switch(iKTDCallData.Kind)
                    {
                        case 2 : Kind = "발신"; break;
                        case 3 : Kind = "수신"; break;
                        case 4 : Kind = "부재중"; break;
                        case 5 : Kind = "실패"; break;
                        case 7 : Kind = "휴대폰"; break;

                    }

                    string[] colRow = new string[6];

                    colRow[0] = iKTDCallData.Caller;
                    colRow[1] = iKTDCallData.Callee;
                    colRow[2] = iKTDCallData.Result;
                    colRow[3] = iKTDCallData.DBID;
                    colRow[4] = iKTDCallData.Date;
                    colRow[5] = Kind;

                    dataGridCallList.Rows.Add(colRow);
                }
            }
        }

        /// <summary>
        /// 로그 아웃 후 통화 리스트 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnAbsenceCallList_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            object oCallList = axKTPCBizX1.GetAbsenceCallListEx();

            if (oCallList == null)
            {
                MessageBox.Show("통화 내역이 존재하지 않습니다.");
                return;
            }

            Array arrCallList = (Array)oCallList;

            if (arrCallList == null)
            {
                MessageBox.Show("통화 내역이 존재하지 않습니다.");
                return;
            }

            dataGridCallList.Rows.Clear();

            for (int i = 0; i < arrCallList.Length; i++)
            {
                object oKTDCallData = arrCallList.GetValue(i);

                if (oKTDCallData == null || !oKTDCallData.GetType().IsCOMObject)
                {
                    continue;
                }

                IKTDCallDataEx iKTDCallData = oKTDCallData as IKTDCallDataEx;

                if (iKTDCallData != null)
                {
                    string Kind = "";

                    switch (iKTDCallData.Kind)
                    {
                        case 2: Kind = "발신"; break;
                        case 3: Kind = "수신"; break;
                        case 4: Kind = "부재중"; break;
                        case 5: Kind = "실패"; break;
                        case 7: Kind = "휴대폰"; break;

                    }

                    string[] colRow = new string[6];

                    colRow[0] = iKTDCallData.Caller;
                    colRow[1] = iKTDCallData.Callee;
                    colRow[2] = iKTDCallData.Result;
                    colRow[3] = iKTDCallData.DBID;
                    colRow[4] = iKTDCallData.Date;
                    colRow[5] = Kind;

                    dataGridCallList.Rows.Add(colRow);
                }
            }
        }

        /// <summary>
        /// 통화 내역 수 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnCallCount_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            int nCallCount = 0;

            nCallCount = axKTPCBizX1.GetCallCount((short)(comboCallType.SelectedIndex + 1));
            textCallCount.Text = Convert.ToString(nCallCount);
        }

        /// <summary>
        /// 통화 내역 가져 오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetCall_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textClSeqno.TextLength == 0)
            {
                MessageBox.Show("통화 일련번호가 없습니다.");
                return;
            }

            dataGridCallList.Rows.Clear();

            object oCallData = axKTPCBizX1.GetCallEx(textClSeqno.Text);

            if (oCallData == null || ! oCallData.GetType().IsCOMObject )
            {
                MessageBox.Show("통화 내역이 존재하지 않습니다.");
                return;
            }

            IKTDCallDataEx iKTDCallData = oCallData as IKTDCallDataEx;
            


            if (iKTDCallData != null )
            {
                string Kind = "";

                switch (iKTDCallData.Kind)
                {
                    case 2: Kind = "발신"; break;
                    case 3: Kind = "수신"; break;
                    case 4: Kind = "부재중"; break;
                    case 5: Kind = "실패"; break;
                    case 7: Kind = "휴대폰"; break;

                }


                string[] colRow = new string[6];

                colRow[0] = iKTDCallData.Caller;
                colRow[1] = iKTDCallData.Callee;
                colRow[2] = iKTDCallData.Result;
                colRow[3] = iKTDCallData.DBID;
                colRow[4] = iKTDCallData.Date;
                colRow[5] = Kind;

                dataGridCallList.Rows.Add(colRow);
            }
        }

        /// <summary>
        /// 통화 내역 삭제 하기 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnDelCallList_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textClSeqno.TextLength == 0)
            {
                MessageBox.Show("통화 일련번호가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.DelCall(textClSeqno.Text))
            {
                case 0 :
                    MessageBox.Show("서버 요청 실패");
                    break;
                case 200 :
                    MessageBox.Show("서버로 요청 성공함");
                    break;
                case 2000 :
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
            }
        }

        /// <summary>
        /// 이전 로그 아웃 이후 문자 내역 리스트
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnAbsenceSmsList_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            object oSmsList = axKTPCBizX1.GetAbsenceSmsList();

            if (oSmsList == null)
            {
                MessageBox.Show("문자 내역이 존재하지 않습니다.");
                return;
            }

            Array arrSmsList = (Array)oSmsList;

            if (arrSmsList == null)
            {
                MessageBox.Show("문자 내역이 존재하지 않습니다.");
                return;
            }

            dataGridGetSmsList.Rows.Clear();

            for (int i = 0; i < arrSmsList.Length; i++)
            {
                object oKTDSmsData = arrSmsList.GetValue(i);

                if (oKTDSmsData == null || !oKTDSmsData.GetType().IsCOMObject)
                {
                    continue;
                }

                IKTDSmsData iKTDSmsData = oKTDSmsData as IKTDSmsData;

                if (iKTDSmsData != null)
                {
                    string[] colRow = new string[5];

                    colRow[0] = iKTDSmsData.Caller;
                    colRow[1] = iKTDSmsData.Callee;
                    colRow[2] = iKTDSmsData.Message;
                    colRow[3] = iKTDSmsData.Result;
                    colRow[4] = iKTDSmsData.Date;

                    dataGridGetSmsList.Rows.Add(colRow);
                }
            }
        }        

        /// <summary>
        /// 문자 내역 리스트 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetSmsList_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textSmsIndex.TextLength == 0 || textSmsCount.TextLength == 0)
            {
                MessageBox.Show("문자 내역 가져올 리스트 정보를 입력하세요");
                return;
            }

            object oSmsList = axKTPCBizX1.GetSmsListEx((short)(comboSmsType.SelectedIndex + 1), Convert.ToInt32(textSmsIndex.Text), Convert.ToInt32(textSmsCount.Text));

            if (oSmsList == null)
            {
                MessageBox.Show("문자 내역이 존재하지 않습니다.");
                return;
            }

            Array arrSmsList = (Array)oSmsList;

            if (arrSmsList == null)
            {
                MessageBox.Show("문자 내역이 존재하지 않습니다.");
                return;
            }

            dataGridGetSmsList.Rows.Clear();

            for (int i = 0; i < arrSmsList.Length; i++)
            {
                object oKTDSmsData = arrSmsList.GetValue(i);

                if (oKTDSmsData == null || !oKTDSmsData.GetType().IsCOMObject)
                {
                    continue;
                }

                IKTDSmsDataEx iKTDSmsData = oKTDSmsData as IKTDSmsDataEx;

                if (iKTDSmsData != null)
                {

                    string Kind = "";

                    switch (iKTDSmsData.Kind)
                    {
                        case 2: Kind = "발신"; break;
                        case 3: Kind = "수신"; break;
                        case 4: Kind = "부재중"; break;
                        case 5: Kind = "실패"; break;
                        case 7: Kind = "휴대폰"; break;

                    }

                    string[] colRow = new string[6];

                    colRow[0] = iKTDSmsData.Caller;
                    colRow[1] = iKTDSmsData.Callee;
                    colRow[2] = iKTDSmsData.Message;
                    colRow[3] = iKTDSmsData.DBID;
                    colRow[4] = iKTDSmsData.Date;
                    colRow[5] = Kind;

                    dataGridGetSmsList.Rows.Add(colRow);
                }
            }
        }

        /// <summary>
        /// 문자 내역 수 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetSmsCount_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            int nSmsCount = 0;

            nSmsCount = axKTPCBizX1.GetSmsCount((short)(comboSmsType.SelectedIndex + 1));
            textSmsCount.Text = Convert.ToString(nSmsCount);
        }

        /// <summary>
        /// 문자 내역 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetSms_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textSlSeqno.TextLength == 0)
            {
                MessageBox.Show("문자 일련번호가 없습니다.");
                return;
            }

            dataGridGetSmsList.Rows.Clear();

            object oSmsData = axKTPCBizX1.GetSmsEx(textSlSeqno.Text);

            if (oSmsData == null || !oSmsData.GetType().IsCOMObject)
            {
                MessageBox.Show("문자 내역이 존재하지 않습니다.");
                return;
            }

            IKTDSmsDataEx iKTDSmsData = oSmsData as IKTDSmsDataEx;

            if (iKTDSmsData != null)
            {

                string Kind = "";

                switch (iKTDSmsData.Kind)
                {
                    case 2: Kind = "발신"; break;
                    case 3: Kind = "수신"; break;
                    case 4: Kind = "부재중"; break;
                    case 5: Kind = "실패"; break;
                    case 7: Kind = "휴대폰"; break;

                }

                string[] colRow = new string[6];
                colRow[0] = iKTDSmsData.Caller;
                colRow[1] = iKTDSmsData.Callee;
                colRow[2] = iKTDSmsData.Message;
                colRow[3] = iKTDSmsData.DBID;
                colRow[4] = iKTDSmsData.Date;
                colRow[5] = Kind;

                dataGridGetSmsList.Rows.Add(colRow);
            }
        }

        /// <summary>
        /// 문자 내역 삭제
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnDelSms_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textSlSeqno.TextLength == 0)
            {
                MessageBox.Show("문자 일련번호가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.DelSms(textSlSeqno.Text))
            {
                case 0 :
                    MessageBox.Show("서버 요청 실패");
                    break;
                case 200 :
                    MessageBox.Show("서버로 요청 성공함");
                    break;
                case 2000 :
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
            }
        }

        /// <summary>
        /// 신규 그룹 추가
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnNewGroup_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textAgName.TextLength == 0 || textPAgSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 그룹 추가를 위한 정보가 없습니다.");
                return;
            }

            textAgSeqno.Text = axKTPCBizX1.NewAddressGroup((short)(comboGrouptype.SelectedIndex + 1), textAgName.Text, textPAgSeqno.Text);

            if (textAgSeqno.Text == "0")
            {
                MessageBox.Show("주소록 그룹 등록에 실패하였습니다.");
            }
        }

        /// <summary>
        /// 그룹 수정
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnEditGroup_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textAgName.TextLength == 0 || textPAgSeqno.TextLength == 0 || textPAgSeqno.TextLength == 0 )
            {
                MessageBox.Show("주소록 그룹 수정을 위한 정보가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.EditAddressGroup((short)(comboGrouptype.SelectedIndex + 1), textAgName.Text, textPAgSeqno.Text, textAgSeqno.Text))
            {
                case 0 :
                    MessageBox.Show("주소록 수정 요청 실패");
                    break;
                case 200 :
                    MessageBox.Show("주소록 수정 요청 성공");
                    break;
                case 2000 :
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 4400 :
                    MessageBox.Show("변경할 주소록 그룹 이름이 없음");
                    break;
                case 4401 :
                    MessageBox.Show("주소록 그룹을 찾을 수 없음");
                    break;
                case 4402 :
                    MessageBox.Show("이미 동일한 주소록 그룹을 가지고 있음");
                    break;
                case 4301 :
                    MessageBox.Show("통화 메모 길이가 256 bytes를 초과");
                    break;
            }
        }

        /// <summary>
        /// 그룹 삭제
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnDelGroup_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if ( textAgSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 그룹 삭제를 위한 정보가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.DelAddressGroup((short)(comboGrouptype.SelectedIndex + 1), textAgSeqno.Text))
            {
                case 0 :
                    MessageBox.Show("주소록 삭제 요청 실패");
                    break;
                case 200 :
                    MessageBox.Show("주소록 그룹 삭제 요청 성공");
                    break;
                case 2000 :
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 4401 :
                    MessageBox.Show("주소록 그룹을 찾을 수 없음");
                    break;
            }
        }

        /// <summary>
        /// 그룹 리스트 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetGroupList_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textPAgSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 그룹 리스트 요청에 필요한 정보가 부족합니다.");
                return;
            }

            object oAddressGroupList = axKTPCBizX1.GetAddressGroupList((short)(comboGrouptype.SelectedIndex + 1), textPAgSeqno.Text);

            if (oAddressGroupList == null)
            {
                MessageBox.Show("주소록 그룹이 존재하지 않습니다.");
                return;
            }

            Array arrAddressGroupList = (Array)oAddressGroupList;

            if (arrAddressGroupList == null)
            {
                MessageBox.Show("주소록 그룹이 존재하지 않습니다.");
                return;
            }

            dataGridGroupList.Rows.Clear();
            for (int i = 0; i < arrAddressGroupList.Length; i++)
            {
                object oKTDAddressGroup = arrAddressGroupList.GetValue(i);

                if (oKTDAddressGroup == null || !oKTDAddressGroup.GetType().IsCOMObject)
                {
                    continue;
                }

                IKTDAddressGroup iKTDAddressGroup = oKTDAddressGroup as IKTDAddressGroup;

                if (iKTDAddressGroup != null)
                {
                    string [] colRow = new string[4];

                    colRow[0] = Convert.ToString(iKTDAddressGroup.Type);
                    colRow[1] = iKTDAddressGroup.PDBID;
                    colRow[2] = iKTDAddressGroup.DBID;
                    colRow[3] = iKTDAddressGroup.Name;

                    dataGridGroupList.Rows.Add(colRow);
                }
            }
        }

        /// <summary>
        /// 주소록 그룹 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetAddressGroup_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textAgSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 그룹 요청에 필요한 정보가 부족합니다.");
                return;
            }

            object oAddressGroup = axKTPCBizX1.GetAddressGroup((short)(comboGrouptype.SelectedIndex + 1), textAgSeqno.Text);

            dataGridGroupList.Rows.Clear();

            if (oAddressGroup != null && oAddressGroup.GetType().IsCOMObject)
            {
                IKTDAddressGroup iKTDAddressGroup = oAddressGroup as IKTDAddressGroup;

                if (iKTDAddressGroup != null)
                {
                    string[] colRow = new string[4];

                    colRow[0] = Convert.ToString(iKTDAddressGroup.Type);
                    colRow[1] = iKTDAddressGroup.PDBID;
                    colRow[2] = iKTDAddressGroup.DBID;
                    colRow[3] = iKTDAddressGroup.Name;

                    dataGridGroupList.Rows.Add(colRow);
                }
            }
            else
            {
                MessageBox.Show("주소록 그룹이 존재하지 않습니다.");
            }
        }

        /// <summary>
        /// 신규 주소록 사용자 추가
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnNewAddressData_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textAdName.TextLength == 0 || textAdPSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 정보가 부족합니다.");
                return;
            }

            if (textAdMNum.TextLength == 0 && textAdHNum.TextLength == 0 &&
                textAdFNum.TextLength == 0 && textAdONum.TextLength == 0)
            {
                MessageBox.Show("전화번호 정보가 모두 없습니다."); 
                return;
            }

            textAdSeqno.Text = axKTPCBizX1.NewAddressData((short)(comboAdType.SelectedIndex + 1), textAdPSeqno.Text,
                                                           textAdName.Text, textAdMNum.Text, textAdONum.Text, textAdHNum.Text,
                                                           textAdFNum.Text, textAdCompany.Text, textAdDepartment.Text, textAdPosition.Text,
                                                           textAdBusiness.Text, textAdzipcode.Text, textAddress.Text, textAdEmail.Text, textAdMemo.Text,
                                                           textAdBirthday.Text, (short)(comboAdBirthdaytype.SelectedIndex), textNgName.Text, textAdMetchance.Text, textAdKeyman.Text,
                                                           textAdFavorite.Text);

            if (textAdSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 사용자 등록에 실패하였습니다.");
            }
        }

        /// <summary>
        /// 주소록 사용자 수정
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnEditAddressData_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textAdPSeqno.TextLength == 0 || textAdSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 일련번호가 없습니다.");
                return;
            }

            if( textAdName.TextLength == 0 )
            {
                MessageBox.Show("주소록 이름이 존재하지 않습니다.");
                return;
            }

            switch (axKTPCBizX1.EditAddressData((short)(comboAdType.SelectedIndex + 1), textAdPSeqno.Text, textAdSeqno.Text,
                                                           textAdName.Text, textAdMNum.Text, textAdONum.Text, textAdHNum.Text,
                                                           textAdFNum.Text, textAdCompany.Text, textAdDepartment.Text, textAdPosition.Text,
                                                           textAdBusiness.Text, textAdzipcode.Text, textAddress.Text, textAdEmail.Text, textAdMemo.Text,
                                                           textAdBirthday.Text, (short)(comboAdBirthdaytype.SelectedIndex), textNgName.Text, textAdMetchance.Text, textAdKeyman.Text,
                                                           textAdFavorite.Text))
            {
                case 0 :
                    MessageBox.Show("주소록 사용자 수정 요청 실패");
                    break;
                case 200 :
                    MessageBox.Show("주소록 사용자 수정 요청 성공");
                    break;
                case 2000 :
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 4401 :
                    MessageBox.Show("주소록 그룹을 찾을 수 없음");
                    break;
                case 4500 :
                    MessageBox.Show("주소록 사용자 이름이 없음");
                    break;
                case 4502 :
                    MessageBox.Show("주소록 사용자 전화번호가 하나도 존재하지 않음");
                    break;
            }
        }

        /// <summary>
        /// 주소록 사용자 삭제
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnDelAddressData_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textAdPSeqno.TextLength == 0 || textAdSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 일련번호가 없습니다.");
                return;
            }

            switch (axKTPCBizX1.DelAddressData((short)(comboAdType.SelectedIndex + 1), textAdPSeqno.Text, textAdSeqno.Text))
            {
                case 0:
                    MessageBox.Show("주소록 사용자 삭제 요청 실패");
                    break;
                case 200:
                    MessageBox.Show("주소록 사용자 삭제 요청 성공");
                    break;
                case 2000:
                    MessageBox.Show("로그인 되어 있지 않음");
                    break;
                case 4500:
                    MessageBox.Show("주소록 사용자 이름이 없음");
                    break;
            }
        }

        /// <summary>
        /// 주소록 사용자 정보 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetAddressData_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textAdSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 일련번호가 존재하지 않습니다.");
                return;
            }

            object oAddressData = axKTPCBizX1.GetAddressData((short)(comboAdType.SelectedIndex + 1), textAdSeqno.Text);

            if (oAddressData != null && oAddressData.GetType().IsCOMObject)
            {
                IKTDAddressData iKTDAddressData = oAddressData as IKTDAddressData;

                dataGridAddressData.Rows.Clear();

                if( iKTDAddressData != null )
                {
                    string[] colRow = new string[20];
                    colRow[0] = Convert.ToString(iKTDAddressData.Type);
                    colRow[1] = iKTDAddressData.DBID;
                    colRow[2] = iKTDAddressData.Name;
                    colRow[3] = iKTDAddressData.Address;
                    colRow[4] = iKTDAddressData.BirthDay;
                    colRow[5] = Convert.ToString(iKTDAddressData.BirthType);
                    colRow[6] = iKTDAddressData.Business;
                    colRow[7] = iKTDAddressData.CompanyName;
                    colRow[8] = iKTDAddressData.Department;
                    colRow[9] = iKTDAddressData.Email;
                    colRow[10] = iKTDAddressData.Favorite;
                    colRow[11] = iKTDAddressData.FaxNum;
                    colRow[12] = iKTDAddressData.HomeNum;
                    colRow[13] = iKTDAddressData.Keyman;
                    colRow[14] = iKTDAddressData.Memo;
                    colRow[15] = iKTDAddressData.MetChance;
                    colRow[16] = iKTDAddressData.MobileNum;
                    colRow[17] = iKTDAddressData.OfficeNum;
                    colRow[18] = iKTDAddressData.Position;
                    colRow[19] = iKTDAddressData.ZipCode;
                    dataGridAddressData.Rows.Add(colRow);
                }
            }
        }

        /// <summary>
        /// 주소록 사용자 리스트 가져오기
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnGetAddressDataList_Click(object sender, EventArgs e)
        {
            if (!bLogin)
            {
                return;
            }

            if (textAdPSeqno.TextLength == 0)
            {
                MessageBox.Show("주소록 그룹 일련번호가 존재하지 않습니다.");
                return;
            }

            object oAddressData = axKTPCBizX1.GetAddressDataList((short)(comboAdType.SelectedIndex + 1), textAdPSeqno.Text);

            if (oAddressData == null)
            {
                MessageBox.Show("주소록 리스트가 존재하지 않습니다.");
                return;
            }

            Array arrAddressData = (Array)oAddressData;

            if (arrAddressData == null)
            {
                MessageBox.Show("주소록 리스트가 존재하지 않습니다.");
                return;
            }

            dataGridAddressData.Rows.Clear();

            for (int i = 0; i < arrAddressData.Length; i++)
            {
                object oKTDAddressData = arrAddressData.GetValue(i);

                if (oKTDAddressData == null || !oKTDAddressData.GetType().IsCOMObject)
                {
                    continue;
                }


                IKTDAddressData iKTDAddressData = oKTDAddressData as IKTDAddressData;

                if (iKTDAddressData != null)
                {
                    string[] colRow = new string[20];
                    colRow[0] = Convert.ToString(iKTDAddressData.Type);
                    colRow[1] = iKTDAddressData.DBID;
                    colRow[2] = iKTDAddressData.Name;
                    colRow[3] = iKTDAddressData.Address;
                    colRow[4] = iKTDAddressData.BirthDay;
                    colRow[5] = Convert.ToString(iKTDAddressData.BirthType);
                    colRow[6] = iKTDAddressData.Business;
                    colRow[7] = iKTDAddressData.CompanyName;
                    colRow[8] = iKTDAddressData.Department;
                    colRow[9] = iKTDAddressData.Email;
                    colRow[10] = iKTDAddressData.Favorite;
                    colRow[11] = iKTDAddressData.FaxNum;
                    colRow[12] = iKTDAddressData.HomeNum;
                    colRow[13] = iKTDAddressData.Keyman;
                    colRow[14] = iKTDAddressData.Memo;
                    colRow[15] = iKTDAddressData.MetChance;
                    colRow[16] = iKTDAddressData.MobileNum;
                    colRow[17] = iKTDAddressData.OfficeNum;
                    colRow[18] = iKTDAddressData.Position;
                    colRow[19] = iKTDAddressData.ZipCode;
                    dataGridAddressData.Rows.Add(colRow);
                }
            }
        }

        /// <summary>
        /// Event Addin Caller 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventAddinCall(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventAddinCallEvent e)
        {
            switch (e.sAddinType)
            {
                case 0 :        // 엑셀
                    break;
                case 1 :        // Internet Explorer
                    break;
                default :
                    return;
            }

            GetRecvPhoneList();

            if (e.nCount <= 0)
            {
                MessageBox.Show("선택된 전화번호가 존재하지 않습니다.");
            }

            switch (e.nSelectType)
            {
                case 1 :        // 전화 걸기
                    if (e.nCount > 1)
                    {
                        // 다자 통화 하기
                    }
                    else
                    {
                        // CTC 하기
                    }
                    break;
                case 2 :        // 문자 보내기
                    break;
            }
        }

        /// <summary>
        /// Event CID
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventCID(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventCIDEvent e)
        {
            string[] colRow = new string[5];

            colRow[0] = e.sCaller;
            colRow[1] = e.sCallee;
            colRow[2] = e.sResult;
            colRow[3] = e.sClSeqno;
            colRow[4] = e.sMiSeqno;

            dataGridCIDList.Rows.Add(colRow);
        }

        /// <summary>
        /// Event Conference Call
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventCON(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventCONEvent e)
        {
            string[] colRow = new string[4];

            colRow[0] = e.sCaller;
            colRow[1] = e.sCallee;
            colRow[2] = e.sResult;
            colRow[3] = e.sCallBackID;

            dataGridCONList.Rows.Add(colRow);
        }


        /// <summary>
        /// Event Server Connect
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventConnect(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventConnectEvent e)
        {
            if (e.nResult == 1)
            {
                textConnectState.Text = "서버 접속 성공";
            }
            else
            {
                textConnectState.Text = "서버 접속 중";
            }
        }

        /// <summary>
        /// Event Click To Call
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventCTC(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventCTCEvent e)
        {
            string[] colRow = new string[4];

            colRow[0] = e.sCaller;
            colRow[1] = e.sCallee;
            colRow[2] = e.sResult;
            colRow[3] = e.sMiSeqno;
            dataGridCTCList.Rows.Add(colRow);
        }

        /// <summary>
        /// Event Login 
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventLogin(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventLoginEvent e)
        {
            bLogin = false;

            switch (e.nResult)
            {
                case 200:
                    bLogin = true;
                    GetPhoneList();
                    break;
                case 300:
                    textConnectState.Text = "로그아웃";
                    break;
                case 400:
                    textConnectState.Text = "다른곳에서 로그인함";
                    break;
                case 401:
                    textConnectState.Text = "인증키 차단으로 인한 강제 로그아웃";
                    break;
            }
        }

        /// <summary>
        /// Event SMS
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventSMS(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventSMSEvent e)
        {
            string[] colRow = new string[4];

            colRow[0] = e.sCaller;
            colRow[1] = e.sCallee;
            colRow[2] = e.sMessage;
            colRow[3] = e.sSlSeqno;

            dataGridSMSList.Rows.Add(colRow);
        }

        /// <summary>
        /// 주소록 사용자 이벤트
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventSyncAddressData(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventSyncAddressDataEvent e)
        {
            string strMessage = "주소록 데이터 ";

            switch( e.nMode )
            {
                case 0 :
                    strMessage += "추가";
                    break;
                case 1 :
                    strMessage += "수정";
                    break;
                case 2 :
                    strMessage += "삭제";
                    break;
            }

            strMessage += " 그룹 일련번호 : ";
            strMessage += e.sAdParentSeqno;
            strMessage += ", 주소록 일련번호 : ";
            strMessage += e.sAdSeqno;

            MessageBox.Show(strMessage);
        }

        /// <summary>
        /// 주소록 그룹 이벤트
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventSyncAddressGroup(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventSyncAddressGroupEvent e)
        {
            string strMessage = "주소록 그룹 ";

            switch (e.nMode)
            {
                case 0:
                    strMessage += "추가";
                    break;
                case 1:
                    strMessage += "수정";
                    break;
                case 2:
                    strMessage += "삭제";
                    break;
            }

            strMessage += " 부모 그룹 일련번호 : ";
            strMessage += e.sAgParentSeqno;
            strMessage += ", 그룹 일련번호 : ";
            strMessage += e.sAgSeqno;

            MessageBox.Show(strMessage);
        }

        /// <summary>
        /// 통화 메모 Sync
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventSyncCallMemo(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventSyncCallMemoEvent e)
        {
            string strMessage = "통화 메모 ";
            
            strMessage = "MODE : ";

            switch (e.nMode)
            {
                case 0 :
                    strMessage += "추가";
                    break;
                case 1 :
                    strMessage += "수정";
                    break;
                case 2 :
                    strMessage += "삭제";
                    break;
            }

            strMessage += ", CALER : ";
            strMessage += e.sCaller;
            strMessage += ", CALLEE : ";
            strMessage += e.sCallee;
            strMessage += ", CALL GROUP : ";
            strMessage += e.sCallGroup;
            strMessage += ", CALL NAME : ";
            strMessage += e.sCallName;
            strMessage += ", 통화 내역 일련번호 : ";
            strMessage += e.sClSeqno;
            strMessage += ", 통화 메모 일련번호 : ";
            strMessage += e.sCmSeqno;
            strMessage += ", 통화 메모 타입 : ";
            strMessage += Convert.ToString(e.sCmType);;
            strMessage += ", 통화 메모 : ";
            strMessage += e.sMemo;

            MessageBox.Show(strMessage);
        }

        /// <summary>
        /// 패스워드 변경
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void EventChangePasswd(object sender, AxKTPCBizLib._IKTPCBizXEvents_EventChangePasswdEvent e)
        {
            MessageBox.Show("비밀번호 : " + e.sPasswd);
        }

        /// <summary>
        /// 수신 전화번호 리스트 갱신
        /// </summary>
        protected void GetRecvPhoneList()
        {
            dataGridRecvPhoneList.Rows.Clear();

            object oRecvPhoneList = axKTPCBizX1.GetRecvPhone();
            IKTDRecvPhone oKTDRecvPhone = null;

            if (oRecvPhoneList != null)
            {
                Array arrRecvPhoneList = (Array)oRecvPhoneList;

                if (arrRecvPhoneList.Length > 0)
                {
                    for (int i = 0; i < arrRecvPhoneList.Length; i++)
                    {
                        object oRecvPhone = arrRecvPhoneList.GetValue(i);

                        if (!oRecvPhone.GetType().IsCOMObject)
                        {
                            continue;
                        }

                        oKTDRecvPhone = oRecvPhone as IKTDRecvPhone;

                        if (oKTDRecvPhone != null)
                        {
                            string[] oRecv = { oKTDRecvPhone.Callee };
                            dataGridRecvPhoneList.Rows.Add(oRecv );
                        }
                    }
                }
            }
        }
        

        /// <summary>
        /// 사용 가능 전화번호 리스트 갱신
        /// </summary>
        protected void GetPhoneList()
        {
            dataGridPhoneList.Rows.Clear();
            comboSendCallNum.Items.Clear();
            comboSMSCallNum.Items.Clear();

            object oPhoneList = axKTPCBizX1.GetPhoneList();
            IKTDPhone oKTDPhone = null;

            if( oPhoneList != null )
            {
                Array arrPhoneList = (Array)oPhoneList;

                if (arrPhoneList.Length > 0)
                {
                    for (int i = 0; i < arrPhoneList.Length; i++)
                    {
                        object oPhone = arrPhoneList.GetValue(i);

                        if (!oPhone.GetType().IsCOMObject)
                        {
                            continue;
                        }

                        oKTDPhone = oPhone as IKTDPhone;

                        if (oKTDPhone != null)
                        {
                            string [] colRow = new string[ 12 ];

                            comboSendCallNum.Items.Add(oKTDPhone.Telnum);
                            comboSMSCallNum.Items.Add(oKTDPhone.Telnum);

                            colRow[0] = oKTDPhone.Telnum;
                            colRow[1] = Convert.ToString(oKTDPhone.Ctc);
                            colRow[2] = Convert.ToString(oKTDPhone.Intercall);
                            colRow[3] = Convert.ToString(oKTDPhone.Tollline);
                            colRow[4] = Convert.ToString(oKTDPhone.Localcall);
                            colRow[5] = Convert.ToString(oKTDPhone.Mobile);
                            colRow[6] = Convert.ToString(oKTDPhone.Cid);
                            colRow[7] = Convert.ToString(oKTDPhone.Smssend);
                            colRow[8] = Convert.ToString(oKTDPhone.Smsrecv);
                            colRow[9] = Convert.ToString(oKTDPhone.Mainnum);
                            colRow[10] = Convert.ToString(oKTDPhone.LineState);                            
                            colRow[11] = oKTDPhone.RecvTel;

                            dataGridPhoneList.Rows.Add(colRow);
                        }
                    }

                    comboSendCallNum.SelectedIndex = 0;
                    comboSMSCallNum.SelectedIndex = 0;
                }
            }
        }

        /// <summary>
        /// 회원 가입 함수
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnUserJoin_Click(object sender, EventArgs e)
        {
            if (textServerType.Text.Length <= 0)
            {
                MessageBox.Show("서버 타입을 입력하세요");
                return;
            }

            axKTPCBizX1.UserJoinEx(Convert.ToInt32(textServerType.Text));
        }

        /// <summary>
        /// 패스워드 찾기 함수
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnFindPasswd_Click(object sender, EventArgs e)
        {
            if (textServerType.Text.Length <= 0)
            {
                MessageBox.Show("서버 타입을 입력하세요");
                return;
            }

            axKTPCBizX1.FindPasswdEx(Convert.ToInt32(textServerType.Text)); 
        }

        /// <summary>
        /// 도움말 함수
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnHelp_Click(object sender, EventArgs e)
        {
            if (textServerType.Text.Length <= 0)
            {
                MessageBox.Show("서버 타입을 입력하세요");
                return;
            }

            axKTPCBizX1.HelpEx(Convert.ToInt32(textServerType.Text));  
        }

        /// <summary>
        /// 회선 청약 함수
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void btnLineJoin_Click(object sender, EventArgs e)
        {
            axKTPCBizX1.LineJoin(textAuthKey.Text);
        }


        /// <summary>
        /// 가입 무선 전화번호 리스트 정보 및 설정 값 구하기 함수
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void BtnGetMobileList_Click(object sender, EventArgs e)
        {
            object oMobilePhone = axKTPCBizX1.GetMobilePhoneList();
            string mPhoneinfo = "";

            if (oMobilePhone != null)
            {
                Array MobilePhoneArray = (Array)oMobilePhone;

                

                if (MobilePhoneArray.Length > 0)
                {

                    for (int i = 0; i < MobilePhoneArray.Length; i++)
                    {

                        object oMPhone = MobilePhoneArray.GetValue(i);

                        if (!oMPhone.GetType().IsCOMObject)
                        {
                            continue;
                        }

                        IKTDMobilePhone oKTDMPhone = oMPhone as IKTDMobilePhone;

                        mPhoneinfo += "무선회선번호 : " + oKTDMPhone.MobilePhoneNum +
                            "CID서비스 : " + oKTDMPhone.MobileCID +
                            "정상서비스여부 : " + oKTDMPhone.MobileStatus + "\n";
                    }
                }
            }
            else
            {
                mPhoneinfo = "가입 회선이 존재하지 않음";
            }

            MessageBox.Show(mPhoneinfo);
        }

        /// <summary>
        /// 착신전환 함수
        /// </summary>
        /// <param name="sender"></param>
        /// <param name="e"></param>
        private void BtnLineState_Click(object sender, EventArgs e)
        {
            try
            {
                if (txtSettingLine.Text.Length < 8 || txtRecvNumber.Text.Length < 8) return;
                
                int result = axKTPCBizX1.SetLineState(txtSettingLine.Text, (short)(cbState.SelectedIndex), txtRecvNumber.Text);

                string resultText = "";

                switch (result)
                {
                    case 0: resultText = "기타 오류"; break;
                    case 200: resultText = "서버로 요청 성공함"; break;
                    case 4002: resultText = "사용가능 회선이 아님"; break;
                    case 4110: resultText = "통화 상태 변경 권한 없음"; break;
                    case 4111: resultText = "통화 상태 번호가 잘못됨(sTelState 확인)"; break;
                    case 1600: resultText = "네트웍 요청 에러"; break;
                    case 1601: resultText = "네트웍 요청 에러"; break;
                    default: resultText = result.ToString(); break;
                }

                MessageBox.Show(resultText);

            }
            catch(Exception e1)
            {
                MessageBox.Show(e1.Message);
            }

        }

        private void OpenAPI_Load(object sender, EventArgs e)
        {

        }



    }
}
