package com.kh.prec01.dto;


import com.kh.prec01.entity.PokeEntity;
import lombok.Getter;
import lombok.ToString;

@Getter
@ToString
public class PokeRequestDto {

    private String name;
    private String telent;

    public PokeEntity toEntity() {
        return PokeEntity.builder()
                .name(name)
                .telent(telent)
                .build();
    }
}
