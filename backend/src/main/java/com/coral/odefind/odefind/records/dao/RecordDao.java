package com.coral.odefind.odefind.records.dao;

import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummary;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

public interface RecordDao extends CrudRepository<Record, Integer> {

    @Query("SELECT r.id, r.category, r.xCoord, r.yCoord FROM Record r")
    Iterable<RecordSummary> getAllRecords();

}
