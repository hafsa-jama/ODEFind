package com.coral.odefind.odefind.controllers;

import org.springframework.web.bind.annotation.RestController;


import com.coral.odefind.odefind.records.RecordService;
import com.coral.odefind.odefind.records.models.FacilityCountDTO;
import com.coral.odefind.odefind.records.models.FlawCountDTO;
import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummaryDTO;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.CrossOrigin;


@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping(path = "/records")
public class RecordController {

    RecordService recordService;

    @Autowired
    RecordController(RecordService recordService) {
        this.recordService = recordService;
    }
    
    @GetMapping("/all")
    private @ResponseBody Iterable<RecordSummaryDTO> getAllRecords(
            @RequestParam(name = "province", required = false) String province,
            @RequestParam(name = "french", required = false) Boolean french,
            @RequestParam(name = "category", required = false) List<Integer> categories,
            @RequestParam(name = "hasCoords", required = false) Boolean hasCoords,
            @RequestParam(name = "validAddress", required = false) Boolean validAddress,
            @RequestParam(name = "validIscedLevel", required = false) Boolean validIscedLevel,
            @RequestParam(name = "fiMissingFlag", required = false) Boolean fiMissingFlag) {

        return recordService.getAllRecords(province, french, categories, hasCoords,
            validAddress, validIscedLevel, fiMissingFlag);
    }

    @GetMapping("/get/{id}")
    private ResponseEntity<Record> getRecordById(@PathVariable String id) {
        Record record = recordService.getRecordId(id);
        return ResponseEntity.ok(record);

    }

    @GetMapping("/search")
    private @ResponseBody Iterable<RecordSummaryDTO> searchRecords(@RequestParam String query) {
        return recordService.searchRecords(query);
    }

    @GetMapping("/flaw-count")
    private @ResponseBody List<FlawCountDTO> getFacilityFlawCounts() {
        return recordService.getFacilityFlawCounts();
    }

    @GetMapping("/facility-count")
    private @ResponseBody List<FacilityCountDTO> getFacilityCounts(
            @RequestParam(name = "p1", required = true) String provinceOne,
            @RequestParam(name = "p2", required = true) String provinceTwo) {
        return recordService.getFacilityCounts(provinceOne, provinceTwo);
    }
    
}
