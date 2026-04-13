package com.kh.prec01.controller;

import com.kh.prec01.Service.PokeService;
import com.kh.prec01.dto.PokeRequestDto;
import com.kh.prec01.dto.PokeResponseDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/poke")
@Slf4j
@CrossOrigin
public class PokeApiController {

    private final PokeService pokeService;

    @PostMapping
    public ResponseEntity<PokeResponseDto> save(@RequestBody PokeRequestDto requestDto){
        PokeResponseDto responseDto = pokeService.save(requestDto);
        return ResponseEntity.status(HttpStatus.OK).body(responseDto);
    }

    @GetMapping
    public ResponseEntity<List<PokeResponseDto>> findAll(){
        List<PokeResponseDto> voList = pokeService.findAll();
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(voList);
    }

    @GetMapping("{id}")
    public ResponseEntity<PokeResponseDto> findById(@PathVariable Long id){
        PokeResponseDto responseDto = pokeService.findById(id);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(responseDto);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<Object> deleteById(@PathVariable Long id){
        pokeService.deleteById(id);
        return ResponseEntity
                .status(HttpStatus.NO_CONTENT)
                .build();

    }

    @PutMapping("{id}")
    public ResponseEntity<PokeResponseDto> updateNameTalent(@PathVariable Long id, @RequestBody PokeRequestDto requestDto){
        PokeResponseDto responseDto = pokeService.updateNameTalent(id , requestDto);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(responseDto);
    }

}
