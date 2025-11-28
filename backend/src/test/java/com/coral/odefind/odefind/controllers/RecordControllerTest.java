package com.coral.odefind.odefind.controllers;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import java.util.List;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;

import com.coral.odefind.odefind.records.RecordService;
import com.coral.odefind.odefind.records.models.FlawCountDTO;
import com.coral.odefind.odefind.records.models.FacilityCountDTO;
import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummary;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.junit.jupiter.api.Assertions.*;

@WebMvcTest(RecordController.class)
class RecordControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private RecordService recordService;

    // This class is needed for unit test involving RecordSummary since it is only an Interface
    // and therefore can't be mocked on its own
    private static class RecordSummaryTest implements RecordSummary {
    
        private final String id;
        private final int iscedMin;
        private final int iscedMax;
        private final Double xCoord;
        private final Double yCoord;
        private final String name;
        private final Boolean hasCoords;
        private final Boolean validAddress;
        private final Boolean validIscedLevel;
        private final Boolean fiMissingFlag;

        RecordSummaryTest (String id, int iscedMin, int iscedMax,
                        Double xCoord, Double yCoord, String name,
                        Boolean hasCoords, Boolean validAddress,
                        Boolean validIscedLevel, Boolean fiMissingFlag) {
            this.id = id;
            this.iscedMin = iscedMin;
            this.iscedMax = iscedMax;
            this.xCoord = xCoord;
            this.yCoord = yCoord;
            this.name = name;
            this.hasCoords = hasCoords;
            this.validAddress = validAddress;
            this.validIscedLevel = validIscedLevel;
            this.fiMissingFlag = fiMissingFlag;
        }

        @Override
        public String getId() {
            return id;
        }

        @Override
        public int getIscedMin() {
            return iscedMin;
        }

        @Override
        public int getIscedMax() {
            return iscedMax;
        }

        @Override
        public Double getxCoord() {
            return xCoord;
        }
        
        @Override
        public Double getyCoord() {
            return yCoord;
        }

        @Override
        public String getName() {
            return name;
        }

        @Override
        public Boolean getHasCoords() {
            return hasCoords;
        }

        @Override
        public Boolean getValidAddress() {
            return validAddress;
        }

        @Override
        public Boolean getValidIscedLevel() {
            return validIscedLevel;
        }

        @Override
        public Boolean getFiMissingFlag() {
            return fiMissingFlag;
        }

    }

    @Test
    //Returns record by Id
    void returnRecordId() throws Exception {
        //Set up a mock response
        Record mockRecord = new Record("1","ON","Ontario Board","Maple School","245 York St",
                        "Toronto",false,0,1,24.67,87.05,true,true,true,true,false);
        when(recordService.getRecordId("1")).thenReturn(mockRecord);

        //API call
        mockMvc.perform(get("/records/get/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"))
                .andExpect(jsonPath("$.province").value("ON"))
                .andExpect(jsonPath("$.authName").value("Ontario Board"))
                .andExpect(jsonPath("$.name").value("Maple School"))
                .andExpect(jsonPath("$.address").value("245 York St"))
                .andExpect(jsonPath("$.locality").value("Toronto"))
                .andExpect(jsonPath("$.french").value(false))
                .andExpect(jsonPath("$.iscedMin").value(0))
                .andExpect(jsonPath("$.iscedMax").value(1))
                .andExpect(jsonPath("$.xCoord").value(24.67))
                .andExpect(jsonPath("$.yCoord").value(87.05))
                .andExpect(jsonPath("$.hasCoords").value(true))
                .andExpect(jsonPath("$.validAddress").value(true))
                .andExpect(jsonPath("$.validIscedLevel").value(true))
                .andExpect(jsonPath("$.fiInferred").value(true))
                .andExpect(jsonPath("$.fiMissingFlag").value(false))
                ;
                

        verify(recordService).getRecordId("1");
    }

    @Test
    //test returns 404 when the record ID does not exist 
    void recordNotFound() throws Exception {
        when(recordService.getRecordId("56ib")).thenReturn(null);

        mockMvc.perform(get("/records/get/56ib")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }

    @Test
    // test exception thrown branch
    void returnByIdException() throws Exception {

        when(recordService.getRecordId("56ib")).thenThrow(new RuntimeException("test"));

        mockMvc.perform(get("/records/get/56ib")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());

    }


    @Test
    // test for a list with one RecordSummary - no filters
    void getAllRecordsListReturn() throws Exception {
        
        RecordSummary record = new RecordSummaryTest("12b", 3, 3, 
                    23.25, 43.54,"Kayla",true,true,true,false);

        when(recordService.getAllRecords(null, null, null, null, 
            null, null, null)).thenReturn(List.of(record));

        mockMvc.perform(get("/records/all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value("12b"))
                .andExpect(jsonPath("$[0].iscedMin").value(3))
                .andExpect(jsonPath("$[0].iscedMax").value(3))
                .andExpect(jsonPath("$[0].xCoord").value(23.25))
                .andExpect(jsonPath("$[0].yCoord").value(43.54))
                .andExpect(jsonPath("$[0].name").value("Kayla"));

    }

    @Test
    // test for an empty list - no filters
    void getAllRecordsEmptyReturn() throws Exception {

        when(recordService.getAllRecords(null, null, null, null, 
            null, null, null)).thenReturn(List.of());

        mockMvc.perform(get("/records/all"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$").isEmpty());


    }

    @Test
    // test for a list with one RecordSummary with a filter
    void getAllRecordsListWithFilter() throws Exception {

        RecordSummary record = new RecordSummaryTest("12b", 3, 3,
                    23.25, 43.54,"School name", true, true, true, false);

        when(recordService.getAllRecords("ON", null, null, null,
            null, null, null)).thenReturn(List.of(record));

        mockMvc.perform(get("/records/all?province=ON"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value("12b"))
                .andExpect(jsonPath("$[0].iscedMin").value(3))
                .andExpect(jsonPath("$[0].iscedMax").value(3))
                .andExpect(jsonPath("$[0].xCoord").value(23.25))
                .andExpect(jsonPath("$[0].yCoord").value(43.54));

    }

    @Test
    //Tests search endpoint response.
    void searchRecordResults() throws Exception {

        RecordSummary resultRecord = new RecordSummaryTest("123", 5, 6, 12.98, 36.76,"Maya", 
                true, true, true, false);
        when(recordService.searchRecords("abc")).thenReturn(List.of(resultRecord));
        mockMvc.perform(get("/records/search")
                .param("query", "abc"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$[0].id").value("123"))
                .andExpect(jsonPath("$[0].xCoord").value(12.98))
                .andExpect(jsonPath("$[0].yCoord").value(36.76))
                .andExpect(jsonPath("$[0].name").value("Maya"));

    }

    @Test
    // Test flaw count endpoint
    void flawCountResults() throws Exception {

        FlawCountDTO countDTOOne = new FlawCountDTO("ON", 5L, 2L, 3L, 4L);
        FlawCountDTO countDTOTwo = new FlawCountDTO("MB", 3L, 4L, 2L, 3L);
        
        List<FlawCountDTO> flawCountList = List.of(countDTOOne, countDTOTwo);

        when(recordService.getFacilityFlawCounts()).thenReturn(flawCountList);

        mockMvc.perform(get("/records/flaw-count"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].province").value("ON"))
                .andExpect(jsonPath("$[0].missingCoordsCount").value(5L))
                .andExpect(jsonPath("$[0].invalidAddressCount").value(2L))
                .andExpect(jsonPath("$[0].invalidIscedLevelCount").value(3L))
                .andExpect(jsonPath("$[0].fiMissingCount").value(4L))
                .andExpect(jsonPath("$[1].province").value("MB"))
                .andExpect(jsonPath("$[1].missingCoordsCount").value(3L))
                .andExpect(jsonPath("$[1].invalidAddressCount").value(4L))
                .andExpect(jsonPath("$[1].invalidIscedLevelCount").value(2L))
                .andExpect(jsonPath("$[1].fiMissingCount").value(3L));

    }

    @Test
    // Test facility count endpoint
    void facilityCountResults() throws Exception {

        FacilityCountDTO provinceOne = new FacilityCountDTO("ON", 3000L, 4000L, 3500L, 3000L, 400L);
        FacilityCountDTO provinceTwo = new FacilityCountDTO("MB", 500L, 1000L, 900L, 500L, 100L);
    
        List<FacilityCountDTO> facilityCountList = List.of(provinceOne, provinceTwo);

        when(recordService.getFacilityCounts("ON", "MB")).thenReturn(facilityCountList);

        mockMvc.perform(get("/records/facility-count?p1=ON&p2=MB"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].province").value("ON"))
                .andExpect(jsonPath("$[0].earlyEducationCount").value(3000L))
                .andExpect(jsonPath("$[0].elementaryCount").value(4000L))
                .andExpect(jsonPath("$[0].middleCount").value(3500L))
                .andExpect(jsonPath("$[0].secondaryCount").value(3000L))
                .andExpect(jsonPath("$[0].postSecondaryCount").value(400L))
                .andExpect(jsonPath("$[1].province").value("MB"))
                .andExpect(jsonPath("$[1].earlyEducationCount").value(500L))
                .andExpect(jsonPath("$[1].elementaryCount").value(1000L))
                .andExpect(jsonPath("$[1].middleCount").value(900L))
                .andExpect(jsonPath("$[1].secondaryCount").value(500L))
                .andExpect(jsonPath("$[1].postSecondaryCount").value(100L));
    
    }

    // invalid query parameters
    // non-numeric values where integers are expected
    @Test
    void getAllRecordsInvalidIscedMin() throws Exception {
        mockMvc.perform(get("/records/all")
                .param("iscedMin", "abc"))
                .andExpect(status().isOk());
    }

    // missing required parameters
    @Test
    void getAllRecordsInvalidProvinceFormat() throws Exception {
        mockMvc.perform(get("/records/all")
                .param("province", "ONTARIO"))
                .andExpect(status().isOk());
    }

    // test search with the query
    @Test
    void searchRecordsEmptyQuery() throws Exception {
        when(recordService.searchRecords("")).thenReturn(List.of());

        mockMvc.perform(get("/records/search")
                .param("query", ""))
                .andExpect(status().isOk());
    }

    // test facility count missing params
    @Test
    void facilityCountMissingParams() throws Exception {
        mockMvc.perform(get("/records/facility-count"))
                .andExpect(status().isBadRequest());
    }

    // service returns null
    @Test
    void getAllRecordsServiceReturnsNull() throws Exception {
        when(recordService.getAllRecords(null, null, null, null, null, null, null))
                .thenReturn(null);

        mockMvc.perform(get("/records/all"))
                .andExpect(status().isOk()) // controller returns 200
                .andExpect(content().string("")); // response body is empty JSON
    }


   

}


