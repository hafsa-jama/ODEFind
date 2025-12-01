package com.coral.odefind.odefind.records.dao;

import com.coral.odefind.odefind.records.models.FlawCountDTO;
import com.coral.odefind.odefind.records.models.FacilityCountDTO;
import com.coral.odefind.odefind.records.models.Record;

import com.coral.odefind.odefind.records.models.RecordSummaryDTO;

import java.util.List;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

public interface RecordDao extends CrudRepository<Record, String> {
    
    @Query("""
        SELECT new com.coral.odefind.odefind.records.models.RecordSummaryDTO(
                r.id,
                r.iscedMin,
                r.iscedMax,
                r.xCoord,
                r.yCoord,
                r.name,
                r.hasCoords,
                r.validAddress,
                r.validIscedLevel,
                r.fiMissingFlag
        )
        FROM Record r
        WHERE (:province IS NULL OR r.province = :province)
        AND (:french IS NULL OR r.french = :french)
        AND (:hasCoords IS NULL OR r.hasCoords = :hasCoords)
        AND (:validAddress IS NULL OR r.validAddress = :validAddress)
        AND (:validIscedLevel IS NULL OR r.validIscedLevel = :validIscedLevel)
        AND (:fiMissingFlag IS NULL OR r.fiMissingFlag = :fiMissingFlag)
        AND (
                (:catOne IS NOT NULL AND :catOne BETWEEN r.iscedMin AND r.iscedMax)
                OR (:catTwo IS NOT NULL AND :catTwo BETWEEN r.iscedMin AND r.iscedMax)
                OR (:catThree IS NOT NULL AND :catThree BETWEEN r.iscedMin AND r.iscedMax)
                OR (:catFour IS NOT NULL AND :catFour BETWEEN r.iscedMin AND r.iscedMax)
                OR (:catFive IS NOT NULL AND :catFive BETWEEN r.iscedMin AND r.iscedMax)
                OR (:catOne IS NULL AND :catTwo IS NULL AND :catThree IS NULL 
                        AND :catFour IS NULL AND :catFive IS NULL)
                )
            """)


    Iterable<RecordSummaryDTO> getAllRecords (
                @Param("province") String province,
                @Param("french") Boolean french,
                @Param("catOne") Integer catOne,
                @Param("catTwo") Integer catTwo,
                @Param("catThree") Integer catThree,
                @Param("catFour") Integer catFour,
                @Param("catFive") Integer catFive,
                @Param("hasCoords") Boolean hasCoords,
                @Param("validAddress") Boolean validAddress,
                @Param("validIscedLevel") Boolean validIscedLevel,
                @Param("fiMissingFlag") Boolean fiMissingFlag);


    @Query("""
                SELECT new com.coral.odefind.odefind.records.models.RecordSummaryDTO(
                        r.id,
                        r.iscedMin,
                        r.iscedMax,
                        r.xCoord,
                        r.yCoord,
                        r.name,
                        r.hasCoords,
                        r.validAddress,
                        r.validIscedLevel,
                        r.fiMissingFlag
                )
                FROM Record r
                WHERE LOWER(r.name) LIKE LOWER(CONCAT('%', :query, '%'))
                    """)
    
    Iterable<RecordSummaryDTO> searchRecords(@Param("query") String query);

    @Query("""
        SELECT new com.coral.odefind.odefind.records.models.FlawCountDTO(
            r.province,
            SUM(CASE WHEN r.hasCoords = false THEN 1 ELSE 0 END),
            SUM(CASE WHEN r.validAddress = false THEN 1 ELSE 0 END),
            SUM(CASE WHEN r.validIscedLevel = false THEN 1 ELSE 0 END),
            SUM(CASE WHEN r.fiMissingFlag = true THEN 1 ELSE 0 END)
        )
        FROM Record r
        GROUP BY r.province   
            """)
    List<FlawCountDTO> getFacilityFlawCounts();

    @Query("""
            SELECT new com.coral.odefind.odefind.records.models.FacilityCountDTO(
                r.province,
                SUM(CASE WHEN r.iscedMin = 0 THEN 1 ELSE 0 END),
                SUM(CASE WHEN r.iscedMin <=1 AND r.iscedMax >=1 THEN 1 ELSE 0 END),
                SUM(CASE WHEN r.iscedMin <=2 AND r.iscedMax >=2 THEN 1 ELSE 0 END),
                SUM(CASE WHEN r.iscedMin <=3 AND r.iscedMax >=3 THEN 1 ELSE 0 END),
                SUM(CASE WHEN r.iscedMax =4 THEN 1 ELSE 0 END)
                )
            FROM Record r
            WHERE r.province = :provinceOne OR r.province = :provinceTwo
            GROUP BY r.province
            """)
    List<FacilityCountDTO> getFacilityCounts(
            @Param("provinceOne") String provinceOne,
            @Param("provinceTwo") String provinceTwo);

}
