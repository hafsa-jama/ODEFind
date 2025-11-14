package com.coral.odefind.odefind.records.dao;

import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummary;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

public interface RecordDao extends CrudRepository<Record, String> {

    @Query("SELECT r.id AS id, r.iscedMin AS iscedMin, r.iscedMax as iscedMax, " + 
            " r.xCoord AS xCoord, r.yCoord AS yCoord FROM Record r")
    Iterable<RecordSummary> getAllRecords();

    @Query("""
        SELECT r.id AS id, r.iscedMin as iscedMin, r.iscedMax AS iscedMax, 
        r.xCoord AS xCoord, r.yCoord AS yCoord
        FROM Record r
        WHERE (:province IS NULL OR r.province = :province)
          AND (:french IS NULL OR r.french = :french)
          AND (:category IS NULL OR r.iscedMin = :category)
            """)
    Iterable<RecordSummary> getFilteredRecords (
            @Param("province") String province,
            @Param("french") Boolean french,
            @Param("category") Integer category);

}
