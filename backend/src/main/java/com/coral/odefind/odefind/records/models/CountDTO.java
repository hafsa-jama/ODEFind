package com.coral.odefind.odefind.records.models;

public class CountDTO {

    Long missingCoordsCount;
    Long invalidAddressCount;
    Long invalidIscedLevelCount;
    Long fiMissingCount;

    public CountDTO(Long missingCoordsCount, Long invalidAddressCount,
            Long invalidIscedLevelCount, Long fiMissingCount) {
        this.missingCoordsCount = missingCoordsCount;
        this.invalidAddressCount = invalidAddressCount;
        this.invalidIscedLevelCount = invalidIscedLevelCount;
        this.fiMissingCount = fiMissingCount;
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
