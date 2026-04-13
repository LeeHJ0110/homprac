package com.kh.prec01.dto;

import com.kh.prec01.entity.PokeEntity;
import lombok.Builder;
import lombok.Getter;
import lombok.ToString;

import java.time.LocalDateTime;

@ToString
@Getter
@Builder
public class PokeResponseDto {
    private Long id;
    private String name;
    private String telent;
    private LocalDateTime createAt;
    private LocalDateTime modifiedAt;

    public static PokeResponseDto from(PokeEntity entity){
        return PokeResponseDto.builder()
                .id(entity.getId())
                .name(entity.getName())
                .telent(entity.getTelent())
                .createAt(entity.getCreateAt())
                .modifiedAt(entity.getModifiedAt())
                .build();
    }
}
