package com.coral.odefind.odefind.records.dao;

import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummary;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

public interface RecordDao extends CrudRepository<Record, String> {

    @Query("SELECT r.id AS id, r.iscedMin AS iscedMin, r.iscedMax as iscedMax, " + 
            " r.xCoord AS xCoord, r.yCoord AS yCoord FROM Record r")
    Iterable<RecordSummary> getAllRecords();

}
