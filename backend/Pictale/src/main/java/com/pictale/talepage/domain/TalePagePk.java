package com.pictale.talepage.domain;

import java.io.Serializable;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class TalePagePk implements Serializable {
    private Long sceneSeq;
    private Long tale;
}
