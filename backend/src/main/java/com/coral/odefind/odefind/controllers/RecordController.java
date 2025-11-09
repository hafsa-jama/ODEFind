package com.coral.odefind.odefind.controllers;

import org.springframework.web.bind.annotation.RestController;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.RecordService;
import com.coral.odefind.odefind.records.models.Record;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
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
    private @ResponseBody Iterable<RecordSummary> getAllRecords() {
        return recordService.getAllRecords();
    }

    @GetMapping("/get/{id}")
    private @ResponseBody  Record getRecordById(@PathVariable String id) {
        return recordService.getRecordId(id);
    }

}
