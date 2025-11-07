package com.coral.odefind.odefind.records.models;

import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "schools")
public class Record {
    @Id
    private String id;
    private String province;
    
    @Column(name = "auth_name")
    private String authName;
    
    private String name;
    private String address;
    private String locality;
    private Boolean french;
    private String category;
    
    @Column(name = "xCoord")
    private Double xCoord;
    
    @Column(name = "yCoord")
    private Double yCoord;

    public Record() {
        
    }

    public Record(String id, String province, String authName, 
                        String name, String address,String locality,
                        Boolean french, String category,Double xCoord,Double yCoord) {
        this.id = id;
        this.province = province;
        this.authName = authName;
        this.name = name;
        this.address = address;
        this.locality = locality;
        this.french = french;
        this.category = category;
        this.xCoord = xCoord;
        this.yCoord = yCoord;

    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getProvince() {
        return province;
    }

    public void setProvince(String province) {
        this.province = province;
    }

    public String getAuthName() {
        return authName;
    }

    public void setAuthName(String authName) {
        this.authName = authName;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getLocality() {
        return locality;
    }

    public void setLocality(String locality) {
        this.locality = locality;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Boolean getFrench() { 
        return french;
    }

    public void setFrench(Boolean french) {
        this.french = french;
    }

    public Double getXCoord() {
        return xCoord;
    }

    public void setXCoord(Double xCoord) {
        this.xCoord = xCoord;
    }

    public Double getYCoord() {
        return yCoord;
    }

    public void setYCoord(Double yCoord) {
        this.yCoord = yCoord;
    }

}
