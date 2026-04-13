package com.kh.prec01.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "POKE")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor(access = AccessLevel.PRIVATE)
@Builder
public class PokeEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "poke_seq_gen")
    @SequenceGenerator(name = "poke_seq_gen", sequenceName = "SEQ_POKE", allocationSize = 1)
    private Long id;

    @Column(length = 100 , nullable = false )
    private String name;

    @Column(length = 100 , nullable = false )
    private String telent;

    @Builder.Default
    @Column(length = 1 , nullable = false )
    private String delYn = "N";

    @Builder.Default
    private LocalDateTime createAt = LocalDateTime.now();
    private LocalDateTime modifiedAt;

    public void delete(){
        delYn = "Y";
        modifiedAt = LocalDateTime.now();
    }

    public void change(String name, String telent){
        this.name = name;
        this.telent = telent;
        modifiedAt = LocalDateTime.now();
    }

}
