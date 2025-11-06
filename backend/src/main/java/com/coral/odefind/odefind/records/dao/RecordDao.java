package com.coral.odefind.odefind.records.dao;

import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummary;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

public interface RecordDao extends CrudRepository<Record, Integer> {

    @Query("SELECT r.id, r.category, r.xCoord, r.yCoord r.ISCED010 AS PK, r.ISCED020 AS K, " + 
        " r.ISCED1 AS E, r.ISCED2 AS JS, r.ISCED3 AS SS, r.ISCED4Plus AS PS FROM Record r")
    Iterable<RecordSummary> getAllRecords();

}
