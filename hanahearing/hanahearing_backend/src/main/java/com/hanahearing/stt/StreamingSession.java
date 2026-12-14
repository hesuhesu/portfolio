package com.hanahearing.stt;
import com.google.api.gax.rpc.BidiStream;
import com.google.cloud.speech.v2.SpeechClient;
import com.google.cloud.speech.v2.StreamingRecognizeRequest;
import com.google.cloud.speech.v2.StreamingRecognizeResponse;
import lombok.RequiredArgsConstructor;

public class StreamingSession {
    private final SpeechClient speechClient;
    private final BidiStream<StreamingRecognizeRequest, StreamingRecognizeResponse> bidiStream;
    private final StringBuilder finalTranscript = new StringBuilder();
    private String currentInterim = "";
    private final String languageCode;
    private final long startedAt;

    public StreamingSession(SpeechClient speechClient,
                            BidiStream<StreamingRecognizeRequest, StreamingRecognizeResponse> bidiStream,
                            String languageCode) {
        this.speechClient = speechClient;
        this.bidiStream = bidiStream;
        this.languageCode = languageCode;
        this.startedAt = System.currentTimeMillis();
    }

    public SpeechClient getSpeechClient() {
        return speechClient;
    }

    public BidiStream<StreamingRecognizeRequest, StreamingRecognizeResponse> getBidiStream() {
        return bidiStream;
    }

    public StringBuilder getFinalTranscript() {
        return finalTranscript;
    }

    public String getLanguageCode() {
        return languageCode;
    }

    public long getStartedAt() {
        return startedAt;
    }

    public String getCurrentInterim() {
        return currentInterim;
    }

    public void setCurrentInterim(String currentInterim) {
        this.currentInterim = currentInterim == null ? "" : currentInterim;
    }

}
