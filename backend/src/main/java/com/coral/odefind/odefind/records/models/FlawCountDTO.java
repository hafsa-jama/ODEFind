package com.coral.odefind.odefind.records.models;

public class FlawCountDTO {

    String province;
    Long missingCoordsCount;
    Long invalidAddressCount;
    Long invalidIscedLevelCount;
    Long fiMissingCount;

    public FlawCountDTO(String province, Long missingCoordsCount, Long invalidAddressCount,
            Long invalidIscedLevelCount, Long fiMissingCount) {
        this.province = province;
        this.missingCoordsCount = missingCoordsCount;
        this.invalidAddressCount = invalidAddressCount;
        this.invalidIscedLevelCount = invalidIscedLevelCount;
        this.fiMissingCount = fiMissingCount;
    }

    public String getProvince() {
        return this.province;
    }

    public Long getMissingCoordsCount() {
        return this.missingCoordsCount;
    }

    public Long getInvalidAddressCount() {
        return this.invalidAddressCount;
    }

    public Long getInvalidIscedLevelCount() {
        return this.invalidIscedLevelCount;
    }

    public Long getfiMissingCount() {
        return this.fiMissingCount;
    }

}
