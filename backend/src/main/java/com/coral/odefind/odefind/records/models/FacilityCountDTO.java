package com.coral.odefind.odefind.records.models;

public class FacilityCountDTO {

    String province;
    Long earlyEducationCount;
    Long elementaryCount;
    Long middleCount;
    Long secondaryCount;
    Long postSecondaryCount;

    public FacilityCountDTO(String province, Long earlyEducationCount, Long elementaryCount,
            Long middleCount, Long secondaryCount, Long postSecondaryCount) {
        
        this.province = province;
        this.earlyEducationCount = earlyEducationCount;
        this.elementaryCount = elementaryCount;
        this.middleCount = middleCount;
        this.secondaryCount = secondaryCount;
        this.postSecondaryCount = postSecondaryCount;
    }

    public String getProvince() {
        return this.province;
    }

    public Long getEarlyEducationCount() {
        return this.earlyEducationCount;
    }

    public Long getElementaryCount() {
        return this.elementaryCount;
    }

    public Long getMiddleCount() {
        return this.middleCount;
    }

    public Long getSecondaryCount() {
        return this.secondaryCount;
    }

    public Long getPostSecondaryCount() {
        return this.postSecondaryCount;
    }
}


