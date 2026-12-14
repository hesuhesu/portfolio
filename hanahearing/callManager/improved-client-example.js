class CallStatusPoller {
    constructor(apiUrl = 'http://localhost:5000/api/calls/status') {
        this.apiUrl = apiUrl;
        
        // localStorage에서 lastEventId 복원 (새로고침 후에도 유지)
        this.lastEventId = localStorage.getItem('callmanager_lastEventId') || null;
        
        this.isPolling = false;
        this.intervalId = null;
        
        console.log(`Initialized with lastEventId: ${this.lastEventId || 'none'}`);
    }
    
    async pollStatus() {
        try {
            // lastEventId 기반 URL 구성
            const url = this.lastEventId 
                ? `${this.apiUrl}?lastEventId=${this.lastEventId}`
                : this.apiUrl;
                
            const response = await fetch(url);
            const result = await response.json();
            
            if (result.success) {
                // 새로운 변경사항이 있다면 UI 업데이트
                if (result.data.hasNewChanges) {
                    console.log(`새 변경사항 감지: ${this.lastEventId || 'none'} → ${result.data.currentEventId}`);
                    this.onNewChanges(result.data);
                } else {
                    console.log(`상태 변화없음: ${this.lastEventId}`);
                }
                
                // localStorage에 저장 (새로고침 후에도 유지됨)
                localStorage.setItem('callmanager_lastEventId', result.data.currentEventId);
                this.lastEventId = result.data.currentEventId;
            }
        } catch (error) {
            console.error('Polling failed:', error);
            
            // 네트워크 오류 시 lastEventId 유지 (서버 복구까지 기다림)
        }
    }
    
    // 수동 초기화 메서드 (필요시 사용)
    resetEventId() {
        localStorage.removeItem('callmanager_lastEventId');
        this.lastEventId = null;
        console.log('Event ID reset - next poll will fetch all current state');
    }
    
    onNewChanges(data) {
        // 새 이벤트 처리
        if (data.recentEvents && data.recentEvents.length > 0) {
            data.recentEvents.forEach(event => {
                this.showNotification(event);
            });
        }
        
        // 활성 통화 UI 업데이트
        this.updateActiveCallsUI(data.activeCalls);
    }
    
    // ... 나머지 메서드들 동일
    
    start() {
        if (!this.isPolling) {
            this.isPolling = true;
            console.log(`CallStatusPoller 시작 (복원된 lastEventId: ${this.lastEventId || 'none'})`);
            
            // 즉시 첫 호출
            this.pollStatus();
            
            // 1초 간격으로 폴링 시작
            this.intervalId = setInterval(() => this.pollStatus(), 1000);
        }
    }
}

// 전역 사용 예시
const poller = new CallStatusPoller();

// DOM 로드 후 시작
document.addEventListener('DOMContentLoaded', () => {
    poller.start();
    
    // 디버깅용: 수동 리셋 버튼
    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            poller.resetEventId();
            console.log('Event ID manually reset');
        });
    }
});