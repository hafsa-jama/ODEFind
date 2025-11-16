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

    @Query("SELECT r.id AS id, r.iscedMin AS iscedMin, r.iscedMax as iscedMax, " + 
            " r.xCoord AS xCoord, r.yCoord AS yCoord, r.name AS name FROM Record r " +
            " WHERE LOWER(r.name) LIKE LOWER(CONCAT('%', :query, '%'))")
    Iterable<RecordSummary> searchRecords(@Param("query") String query);

}
