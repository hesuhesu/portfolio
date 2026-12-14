package com.hanahearing.stt;

public class ClientMessage {
    private String type;
    private String data;
    private Integer sampleRateHertz;
    private String languageCode;

    public String getType() {
        return type;
    }

    public String getData() {
        return data;
    }

    public Integer getSampleRateHertz() {
        return sampleRateHertz;
    }

    public String getLanguageCode() {
        return languageCode;
    }

    public void setType(String type) {
        this.type = type;
    }

    public void setData(String data) {
        this.data = data;
    }

    public void setSampleRateHertz(Integer sampleRateHertz) {
        this.sampleRateHertz = sampleRateHertz;
    }

    public void setLanguageCode(String languageCode) {
        this.languageCode = languageCode;
    }
}
