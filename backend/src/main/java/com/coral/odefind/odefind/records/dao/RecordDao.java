package com.coral.odefind.odefind.records.dao;

import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummary;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

public interface RecordDao extends CrudRepository<Record, String> {

    @Query("""
        SELECT r.id AS id, r.iscedMin as iscedMin, r.iscedMax AS iscedMax, 
        r.xCoord AS xCoord, r.yCoord AS yCoord
        FROM Record r
        WHERE (:province IS NULL OR r.province = :province)
          AND (:french IS NULL OR r.french = :french)
          AND (
                (:minCat IS NULL OR :maxCat IS NULL)
                OR (r.iscedMin <= :minCat AND r.iscedMax >= :maxCat)
              )
            """)
    Iterable<RecordSummary> getAllRecords (
            @Param("province") String province,
            @Param("french") Boolean french,
            @Param("minCat") Integer minCat,
            @Param("maxCat") Integer maxCat);

}
