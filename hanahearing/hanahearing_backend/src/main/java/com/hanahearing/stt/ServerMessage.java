package com.hanahearing.stt;

public class ServerMessage {
    private String type;
    private String text;
    private String displayText;
    private String message;

    public ServerMessage() {
    }

    public ServerMessage(String type, String text, String displayText, String message) {
        this.type = type;
        this.text = text;
        this.displayText = displayText;
        this.message = message;
    }

    public static ServerMessage started() {
        return new ServerMessage("started", null, null, null);
    }

    public static ServerMessage interim(String segmentText, String displayText) {
        return new ServerMessage("interim", segmentText, displayText, null);
    }

    public static ServerMessage fin(String segmentText, String displayText) {
        return new ServerMessage("final", segmentText, displayText, null);
    }

    public static ServerMessage error(String message) {
        return new ServerMessage("error", null, null, message);
    }

    public static ServerMessage closed() {
        return new ServerMessage("closed", null, null, null);
    }

    public String getType() {
        return type;
    }

    public String getText() {
        return text;
    }

    public String getDisplayText() {
        return displayText;
    }

    public String getMessage() {
        return message;
    }

    public void setType(String type) {
        this.type = type;
    }

    public void setText(String text) {
        this.text = text;
    }

    public void setDisplayText(String displayText) {
        this.displayText = displayText;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
