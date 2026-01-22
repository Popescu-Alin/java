package com.example.backend.model;

import jakarta.persistence.*;
import org.hibernate.annotations.GenericGenerator;



@Entity
@Table(name = "IdentityCard")
public class IdentityCard {

    public IdentityCard(int id, byte[] data) {
        this.id = id;
        this.data = data;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;

    @Lob
    @Column(nullable = false, columnDefinition = "LONGBLOB")
    private byte[] data;

    public IdentityCard() {
    }

    public byte[] getData() {
        return data;
    }

    public void setData(byte[] data) {
        this.data = data;
    }
}