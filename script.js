(function(){
    var script = {
 "start": "this.init(); this.playList_9EB5ECE4_9065_E7BF_41E0_41311C02FBC1.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA].forEach(function(component) { component.set('visible', false); }) }",
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "rootPlayer",
 "children": [
  "this.MainViewer",
  "this.Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A",
  "this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8",
  "this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32",
  "this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128",
  "this.Image_96BE57AC_8377_A025_41D3_EB7473802859",
  "this.Container_995DA95F_88CD_80C1_41DE_FDAFA4A0A41E",
  "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
  "this.Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978",
  "this.Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F",
  "this.veilPopupPanorama",
  "this.zoomImagePopupPanorama",
  "this.closeButtonPopupPanorama"
 ],
 "scrollBarVisible": "rollOver",
 "gap": 10,
 "width": "100%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "buttonToggleMute": "this.IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48",
 "overflow": "visible",
 "propagateClick": false,
 "minHeight": 20,
 "scrollBarWidth": 10,
 "desktopMipmappingEnabled": false,
 "mobileMipmappingEnabled": false,
 "paddingRight": 0,
 "vrPolyfillScale": 1,
 "verticalAlign": "top",
 "minWidth": 20,
 "layout": "absolute",
 "definitions": [{
 "easing": "cubic_in_out",
 "id": "effect_97A7571E_8644_A592_41C8_A4BA8490F028",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -156.02,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F572D9D_9065_E189_41CB_88AAC24C0E58",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -137.43,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_77272795_798A_87D1_41DC_5158A2CBB751",
 "image": {
  "levels": [
   {
    "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 1.94,
 "hideEasing": "cubic_out",
 "hfov": 3.11
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8DED0_8647_DB78_41D2_CC7969AD0BEF",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_730DE196_795A_3333_41DD_463039028651_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_69932A6F_796A_1112_41C9_9F6D384F1E64",
  "this.overlay_9CF1643E_84FC_A022_41C2_6B0D01B302FC",
  "this.overlay_9CFC55A8_84F3_E02D_41DF_C645EECB896C",
  "this.popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B",
  "this.popup_9DED682A_84F5_602D_41DB_E83E83F08020",
  "this.overlay_8530E856_88BF_80C3_41BD_7ADD1C8BAA0E"
 ],
 "label": "gerbang depan fkip",
 "thumbnailUrl": "media/panorama_730DE196_795A_3333_41DD_463039028651_t.jpg",
 "class": "Panorama",
 "id": "panorama_730DE196_795A_3333_41DD_463039028651",
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "backwardYaw": 23.98,
   "yaw": 171.17,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "partial": false
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A5E723_8644_A5B2_41B2_EC98779EDC99",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "id": "MainViewerMapPlayer",
 "viewerArea": "this.MainViewer",
 "class": "MapPlayer",
 "movementMode": "constrained"
},
{
 "initialPosition": {
  "yaw": 166.67,
  "class": "PanoramaCameraPosition",
  "pitch": -2.5
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F84ECF_8647_DB68_41BD_5F098DFE5B26",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "levels": [
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_0.png",
   "width": 3490,
   "class": "ImageResourceLevel",
   "height": 2909
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1707
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 853
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 426
  }
 ],
 "id": "ImageResource_9E7C08FC_84F7_6026_41D0_7EB56A141B4E",
 "class": "ImageResource"
},
{
 "levels": [
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A4BD69_799B_8B71_41B3_7C449F5669A6",
 "class": "ImageResource"
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF7ED0_8647_DB78_41D7_B0B87B45161A",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8D71F_8644_A592_41D6_2D0DBB0C05C1",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A7F720_8644_A5AE_41DC_10EA9D01CF8F",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A6E723_8644_A5B2_41B3_CD22027801C9",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 3",
 "id": "panorama_732C4028_795E_111F_41D2_D52E4FD149C5",
 "class": "Panorama",
 "overlays": [
  "this.overlay_685CECFA_797A_12F3_41CA_284AB39877D8",
  "this.overlay_6B19834E_797A_3712_41C2_6C2619E66D7D",
  "this.overlay_9303F95E_8642_F968_41D4_144496208BD4"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 87.61,
   "yaw": 109.76,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B"
  },
  {
   "backwardYaw": 55.11,
   "yaw": -90.51,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_t.jpg",
 "hfovMax": 130
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan masuk 7",
 "id": "panorama_7337AB58_795E_173E_41D0_979CD2C06DC4",
 "class": "Panorama",
 "overlays": [
  "this.overlay_683C2011_7967_F10E_41DB_64D0D456C23A",
  "this.overlay_6BAA75D6_7966_3333_4175_3ACF70D7C37A",
  "this.overlay_932B97D5_8642_6978_41C9_F823D61BA3D2",
  "this.overlay_93B8BEC8_8642_DB68_41D1_3E39C7C3A04C"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -11.67,
   "yaw": -113.93,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644"
  },
  {
   "backwardYaw": 6.64,
   "yaw": 156.13,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": 32.76,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F988F62_9065_E2BB_41DD_66F7F1E4557C",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -172.51,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1",
 "image": {
  "levels": [
   {
    "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -6.63,
 "hideEasing": "cubic_out",
 "hfov": 3.34
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": 159.85,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_76843F65_798E_8771_41BB_82610C86C03A",
 "image": {
  "levels": [
   {
    "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_5.png",
    "width": 415,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -13.01,
 "hideEasing": "cubic_out",
 "hfov": 1.35
},
{
 "levels": [
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A85D6F_799B_8B71_41DD_893C604BF300",
 "class": "ImageResource"
},
{
 "buttonToggleHotspots": "this.IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
 "buttonToggleGyroscope": "this.IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
 "viewerArea": "this.MainViewer",
 "displayPlaybackBar": true,
 "touchControlMode": "drag_rotation",
 "mouseControlMode": "drag_acceleration",
 "gyroscopeVerticalDraggingEnabled": true,
 "id": "MainViewerPanoramaPlayer",
 "buttonCardboardView": "this.IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
 "class": "PanoramaPlayer"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AA471B_8644_A592_41C2_625C06D5075B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": 173.73,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F009E0C_9065_E28F_41D4_290BBAF158EB",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_68329017_797E_1132_41D9_4A43DED4B69B",
  "this.overlay_6818F1F7_797E_32F2_41BE_FF50D45EF3A8",
  "this.overlay_937CDF8B_864E_D9E8_41DD_D1826AB3A649"
 ],
 "label": "Jalan Masuk 1",
 "thumbnailUrl": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_t.jpg",
 "class": "Panorama",
 "id": "panorama_732897FE_795A_1EF2_41D2_232B328B8366",
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "backwardYaw": -147.24,
   "yaw": -23.54,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22"
  },
  {
   "backwardYaw": -93.07,
   "yaw": 155.92,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "partial": false
},
{
 "levels": [
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_0.png",
   "width": 5000,
   "class": "ImageResourceLevel",
   "height": 3000
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_1.png",
   "width": 4096,
   "class": "ImageResourceLevel",
   "height": 2457
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_2.png",
   "width": 2048,
   "class": "ImageResourceLevel",
   "height": 1228
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_3.png",
   "width": 1024,
   "class": "ImageResourceLevel",
   "height": 614
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_4.png",
   "width": 512,
   "class": "ImageResourceLevel",
   "height": 307
  }
 ],
 "id": "ImageResource_9E7EC8FA_84F7_6022_41E0_59ED03396337",
 "class": "ImageResource"
},
{
 "initialPosition": {
  "yaw": 167.8,
  "class": "PanoramaCameraPosition",
  "pitch": -1.56
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_733590C3_795E_F112_41B8_CB3EED805644_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8FED0_8647_DB78_41E0_575030086EA8",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8DED3_8647_DB78_41D9_E50F048D2ECF",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A6A722_8644_A5AD_41E0_AC3E71368873",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "levels": [
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_0.png",
   "width": 2099,
   "class": "ImageResourceLevel",
   "height": 4740
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_1.png",
   "width": 1813,
   "class": "ImageResourceLevel",
   "height": 4096
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_2.png",
   "width": 906,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_3.png",
   "width": 453,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_4.png",
   "width": 226,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_68A91D71_799B_8B6E_41CC_A309AC36F7EF",
 "class": "ImageResource"
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8CED0_8647_DB78_41BF_BEA7D5C1EF26",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -86.07,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B",
 "image": {
  "levels": [
   {
    "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_3.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 614
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 28.47,
 "hideEasing": "cubic_out",
 "hfov": 10.31
},
{
 "levels": [
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_0.png",
   "width": 1203,
   "class": "ImageResourceLevel",
   "height": 2939
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_1.png",
   "width": 838,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_2.png",
   "width": 419,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_3.png",
   "width": 209,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_68BA0D5F_799B_8B52_41D4_37D218D628E6",
 "class": "ImageResource"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AA171B_8644_A592_41B9_53168EAB56D3",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -8.83,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "automaticZoomSpeed": 10,
 "id": "camera_9F754D56_9065_E69B_4165_F059F2092E00",
 "class": "PanoramaCamera"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 5",
 "id": "panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6855F346_7979_F712_41DC_FE1424AD9605",
  "this.overlay_6BE39FDA_7966_6F33_41C1_757BAE53A703"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 167.75,
   "yaw": 175.14,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644"
  },
  {
   "backwardYaw": 168.34,
   "yaw": -6.27,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_t.jpg",
 "hfovMax": 130
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "vfov": 180,
 "overlays": [
  "this.overlay_69895925_7966_7316_41D9_9483552DC1C3",
  "this.overlay_699EA298_7966_313F_41C7_796941606DFB"
 ],
 "label": "Gerbang Parkir 2",
 "thumbnailUrl": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_t.jpg",
 "class": "Panorama",
 "id": "panorama_76DBDE64_7966_1116_41DE_3E095CADAC22",
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "backwardYaw": 171.17,
   "yaw": 23.98,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_730DE196_795A_3333_41DD_463039028651"
  },
  {
   "backwardYaw": -23.54,
   "yaw": -147.24,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "partial": false
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AA7719_8644_A59E_41D5_F9043E3F73C9",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -126.84,
  "class": "PanoramaCameraPosition",
  "pitch": 9.01
 },
 "automaticZoomSpeed": 10,
 "displayOriginPosition": {
  "hfov": 165,
  "yaw": -126.84,
  "class": "RotationalCameraDisplayPosition",
  "pitch": -90,
  "stereographicFactor": 1
 },
 "id": "panorama_730DE196_795A_3333_41DD_463039028651_camera",
 "class": "PanoramaCamera",
 "displayMovements": [
  {
   "easing": "linear",
   "class": "TargetRotationalCameraDisplayMovement",
   "duration": 1000
  },
  {
   "easing": "cubic_in_out",
   "targetPitch": 9.01,
   "targetStereographicFactor": 0,
   "class": "TargetRotationalCameraDisplayMovement",
   "duration": 5000
  }
 ]
},
{
 "id": "ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer",
 "viewerArea": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
 "class": "MapPlayer",
 "movementMode": "constrained"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A62722_8644_A5AD_41DC_B5F51B3FDC1B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9671C_8644_A596_41D7_A9828942BC4E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A6F722_8644_A5AD_41C0_4747DC944108",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": 157.6,
  "class": "PanoramaCameraPosition",
  "pitch": -2.81
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_732897FE_795A_1EF2_41D2_232B328B8366_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": 175.13,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72",
 "image": {
  "levels": [
   {
    "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_3.png",
    "width": 453,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -13.89,
 "hideEasing": "cubic_out",
 "hfov": 1.46
},
{
 "initialPosition": {
  "yaw": -70.24,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9FB96F30_9065_E297_41D2_F8157F16CCA0",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF0ED0_8647_DB78_41CC_6274EFB9D323",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A67723_8644_A5B2_41C3_F6D68539D6F4",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "fieldOfViewOverlayInsideColor": "#FFFFFF",
 "id": "map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
 "class": "Map",
 "fieldOfViewOverlayOutsideColor": "#000000",
 "width": 11204,
 "label": "maps besar",
 "image": {
  "levels": [
   {
    "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74.png",
    "width": 3200,
    "class": "ImageResourceLevel",
    "height": 2421
   },
   {
    "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_lq.png",
    "width": 294,
    "tags": "preload",
    "class": "ImageResourceLevel",
    "height": 223
   }
  ],
  "class": "ImageResource"
 },
 "minimumZoomFactor": 1,
 "overlays": [
  "this.overlay_9DD49349_905D_2289_41C2_711505566A19",
  "this.overlay_9D32586D_905F_2E89_41DF_AB48C1123197",
  "this.overlay_9C80726A_905F_E28B_41DC_5A2758A06CD3",
  "this.overlay_9C80BE04_905C_E27F_41D8_164DCCD8B329",
  "this.overlay_9D45A425_905D_26B9_41CA_1AA215B32AC1",
  "this.overlay_9CB727E7_905C_E1B9_41CB_46A0C0B86BE6",
  "this.overlay_9D77C761_905B_22B8_41BB_FCBA9A8D5A51",
  "this.overlay_9D502A1F_9064_E289_41E0_FF5E12F0B8F0",
  "this.overlay_9C8E8AFD_9065_2389_41D9_61645182ACC6",
  "this.overlay_9D469102_9065_7E7B_41C0_A1FBB5AE6A1D"
 ],
 "fieldOfViewOverlayInsideOpacity": 0.4,
 "scaleMode": "fit_inside",
 "fieldOfViewOverlayOutsideOpacity": 0,
 "thumbnailUrl": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_t.png",
 "maximumZoomFactor": 1.2,
 "initialZoomFactor": 1.2,
 "fieldOfViewOverlayRadiusScale": 0.3,
 "height": 8477
},
{
 "initialPosition": {
  "yaw": 175.93,
  "class": "PanoramaCameraPosition",
  "pitch": -5.94
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AAC719_8644_A59E_41D4_220A7276A86B",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -124.89,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9E4DC074_9065_FE9F_41CE_A2C6BC6AE58D",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -92.39,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9E44B05B_9065_FE89_41D0_A5DC4588907C",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF0ED5_8647_DB78_41D0_D9D7E81F8208",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "levels": [
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A80D6E_799B_8B72_41B8_29D9B1ED38A5",
 "class": "ImageResource"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "IMG_20260414_121112_00_078",
 "id": "panorama_732A663F_795A_1172_41DA_08FB976B5F29",
 "class": "Panorama",
 "overlays": [
  "this.overlay_8940EA49_864C_AFF1_41D8_B4C4C568CBE3",
  "this.overlay_89AD2BF2_8643_EC92_41D5_B447BE9611BF",
  "this.overlay_955BD558_86DE_7862_4180_B86C82E09447"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -73.87,
   "yaw": 138.95,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A"
  },
  {
   "backwardYaw": -177.08,
   "yaw": 2.15,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D"
  },
  {
   "backwardYaw": 167.2,
   "yaw": -31.31,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_t.jpg",
 "hfovMax": 130
},
{
 "levels": [
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A11D68_799B_8B7E_41C8_8B1131697682",
 "class": "ImageResource"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A59723_8644_A5B2_41D3_690CCFE7F28A",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF5ED0_8647_DB78_41DF_6A3961770288",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FFCED3_8647_DB78_41C4_D861B1825371",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8CED3_8647_DB78_41C5_5CD6DF83E36E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FFAED2_8647_DB78_41D2_A95FF4AED272",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F88ED0_8647_DB78_41E0_A315401F8875",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "levels": [
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A65D6C_799B_8B77_41D5_E5F02E01DCDF",
 "class": "ImageResource"
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FE3ED3_8647_DB78_41D2_BBB08487BCB2",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F89ED3_8647_DB78_41DB_96E54F9FBB8F",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -139.57,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_74647F32_798A_88D3_41B8_340BE1EA3095",
 "image": {
  "levels": [
   {
    "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_2.png",
    "width": 419,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -11.04,
 "hideEasing": "cubic_out",
 "hfov": 1.34
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A7371E_8644_A592_41E0_7876BBD8657A",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A7C720_8644_A5AE_41D8_108F9B1A8435",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A5F723_8644_A5B2_41DA_0FA798B83203",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 6",
 "id": "panorama_733590C3_795E_F112_41B8_CB3EED805644",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6820DD75_7966_F3F6_41CA_314629390F58",
  "this.overlay_6B75F511_7966_330E_41C1_69FB2EAB4368"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -113.93,
   "yaw": -11.67,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  },
  {
   "backwardYaw": 175.14,
   "yaw": 167.75,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_t.jpg",
 "hfovMax": 130
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A44725_8644_A5B7_41DE_93BE6A2F7F99",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8B71E_8644_A592_41C8_9E0B3D590548",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": 168.33,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F13DE2F_9065_E289_41BD_37C8ADAA40D6",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8EED0_8647_DB78_41C3_1F4788D12528",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -177.85,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F261DC6_9065_E1FB_41DC_9913C56A2541",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A50723_8644_A5B2_41BC_8488D91441C0",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AA3719_8644_A59E_41C3_50CFE190EF41",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F89ED0_8647_DB78_41C5_8E37D09E11F4",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": 87.56,
  "class": "PanoramaCameraPosition",
  "pitch": -2.5
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_73259445_795E_1116_41DB_B4DF38EAD57B_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 156.66,
  "class": "PanoramaCameraPosition",
  "pitch": -9.07
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 8",
 "id": "panorama_7334C51E_795E_1332_41D3_A11F441094B5",
 "class": "Panorama",
 "overlays": [
  "this.overlay_682F5C78_7966_11FE_41CD_6C1B53783312",
  "this.overlay_6B7F6870_7966_11F0_41C8_0219E9813E08"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 156.13,
   "yaw": 6.64,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_t.jpg",
 "hfovMax": 130
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8AED0_8647_DB78_41DE_6C57DA00A499",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A7071F_8644_A592_41CA_78B2AE9CE71E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F88ED3_8647_DB78_41A5_5927605BC39D",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A52723_8644_A5B2_41D6_AD243B3FE42C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF3ED0_8647_DB78_41D4_89B86F7B6EAE",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -162.4,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_763FC8FB_798A_8951_41DA_C940055C8CA1",
 "image": {
  "levels": [
   {
    "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 3.15,
 "hideEasing": "cubic_out",
 "hfov": 3.35
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8BED0_8647_DB78_41D4_54AE55BAB407",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A7C71E_8644_A592_41C5_12B32CEC1BEF",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -172.93,
  "class": "PanoramaCameraPosition",
  "pitch": -7.19
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_7334C51E_795E_1332_41D3_A11F441094B5_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8771C_8644_A596_419E_D33F7C71A316",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A5D723_8644_A5B2_41D5_7A61202EBEEF",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF4ED2_8647_DB78_41D9_C6715B9DA0BC",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF9ED2_8647_DB78_41D7_DDC39EC7D801",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "fieldOfViewOverlayInsideColor": "#FFFFFF",
 "id": "map_968B4330_867E_E938_41D3_3E0E0053A7B8",
 "class": "Map",
 "fieldOfViewOverlayOutsideColor": "#000000",
 "width": 7723,
 "label": "Full Maps tanpa bg",
 "image": {
  "levels": [
   {
    "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8.png",
    "width": 3200,
    "class": "ImageResourceLevel",
    "height": 2356
   },
   {
    "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_lq.png",
    "width": 298,
    "tags": "preload",
    "class": "ImageResourceLevel",
    "height": 220
   }
  ],
  "class": "ImageResource"
 },
 "minimumZoomFactor": 0.5,
 "overlays": [
  "this.overlay_8AF6F1FB_86BE_9826_41DF_680BEA8B32BD",
  "this.overlay_8B86BCEE_86BD_883E_41D8_841EC407194A",
  "this.overlay_8A30A893_86BD_88E6_41CC_EE41C868D6C1",
  "this.overlay_8BF835D7_86C2_B86E_41CB_E391DC95FF32",
  "this.overlay_8BDDB7D1_86C3_9862_41AE_DE6E25461693",
  "this.overlay_8A36AE74_86C2_8821_41AE_AD0882BA6A6D",
  "this.overlay_8A606ACC_86C2_8862_41C5_317E8F31F303",
  "this.overlay_8BCBF555_86C2_B862_41DB_F2F9E23733CF",
  "this.overlay_8ADEAF82_86C6_88E6_41B1_C0D290E5EE79",
  "this.overlay_8A3B9C44_86C6_8862_41D4_8056BF0DBDCE"
 ],
 "fieldOfViewOverlayInsideOpacity": 0.4,
 "scaleMode": "fit_inside",
 "fieldOfViewOverlayOutsideOpacity": 0,
 "thumbnailUrl": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_t.png",
 "maximumZoomFactor": 1.2,
 "initialZoomFactor": 1,
 "fieldOfViewOverlayRadiusScale": 0.3,
 "height": 5687
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8671E_8644_A592_41D5_495A0BE30924",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -23.87,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9FED1E7B_9065_E289_41D2_2778909E1810",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 2.92,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9E750029_9065_FE89_41D6_60A2C88136F8",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF2ED5_8647_DB78_41CD_81D3FD1EB50D",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": 89.49,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F301DE7_9065_E1B8_41B9_F6EA98943109",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 66.07,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9E6BCFE0_9065_E1B7_41C5_DAA67A70F980",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "levels": [
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_0.png",
   "width": 7446,
   "class": "ImageResourceLevel",
   "height": 18366
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_1.png",
   "width": 6642,
   "class": "ImageResourceLevel",
   "height": 16384
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_2.png",
   "width": 3321,
   "class": "ImageResourceLevel",
   "height": 8192
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_3.png",
   "width": 1660,
   "class": "ImageResourceLevel",
   "height": 4096
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_4.png",
   "width": 830,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_5.png",
   "width": 415,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_6.png",
   "width": 207,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_68A3FD68_799B_8B7E_41C2_259FAA6BAC64",
 "class": "ImageResource"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AAE71B_8644_A592_41C1_056115F5BF8C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8171F_8644_A592_41D3_30E1AE7A412A",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A56722_8644_A5AD_41E0_C2CBE067618D",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8FED3_8647_DB78_41E0_040CE0D39935",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -145.66,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_9DED682A_84F5_602D_41DB_E83E83F08020",
 "image": {
  "levels": [
   {
    "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 853
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 11.92,
 "hideEasing": "cubic_out",
 "hfov": 7.73
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F8EED3_8647_DB78_41DE_E1E2A3D6C485",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A7471F_8644_A592_41DB_4ECC5BF30F40",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -149.47,
  "class": "PanoramaCameraPosition",
  "pitch": -2.81
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A6D722_8644_A5AD_41DE_38B4AC595904",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "IMG_20260414_121636_00_082",
 "id": "panorama_7339EA8B_795A_1112_41D9_B4821535CB6C",
 "class": "Panorama",
 "overlays": [
  "this.overlay_89BD788C_8644_AB76_4195_4E1FB4830A3A",
  "this.overlay_96DAD402_8644_9B72_41D4_5BA2CCA6E182"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -31.31,
   "yaw": 167.2,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_t.jpg",
 "hfovMax": 130
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 2",
 "id": "panorama_73259445_795E_1116_41DB_B4DF38EAD57B",
 "class": "Panorama",
 "overlays": [
  "this.overlay_684B771F_797A_7F32_41AA_B1E15F2F4080",
  "this.overlay_6B475171_797A_130E_41D9_189DA81B6886",
  "this.overlay_931E63E2_8641_A958_41DE_4882C8D7462C"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 109.76,
   "yaw": 87.61,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5"
  },
  {
   "backwardYaw": 155.92,
   "yaw": -93.07,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_t.jpg",
 "hfovMax": 130
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9371C_8644_A596_41C0_F60F44C6C67D",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -149.08,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_762D2A32_798B_88D3_41D5_560043672137",
 "image": {
  "levels": [
   {
    "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 1.33,
 "hideEasing": "cubic_out",
 "hfov": 3.36
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9371B_8644_A592_41D0_6FC6B2B7066E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FFEED2_8647_DB78_41D9_A8678B412BE8",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "autoplay": true,
 "loop": true,
 "audio": {
  "oggUrl": "media/audio_697E5691_798A_79D1_41A1_2D79992CAD7C.ogg",
  "mp3Url": "media/audio_697E5691_798A_79D1_41A1_2D79992CAD7C.mp3",
  "class": "AudioResource"
 },
 "id": "audio_697E5691_798A_79D1_41A1_2D79992CAD7C",
 "data": {
  "label": "Mars FKIP Unila 2026 - fkip unila"
 },
 "class": "PanoramaAudio"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9E71C_8644_A596_41D1_5660488F097B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 4",
 "id": "panorama_732C3B40_795E_770E_41CC_1473FC0A1A20",
 "class": "Panorama",
 "overlays": [
  "this.overlay_684C4536_797A_1373_41A7_98C1BBB267FD",
  "this.overlay_6AE09342_797A_1713_41D3_2D641E961946"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": -90.51,
   "yaw": 55.11,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5"
  },
  {
   "backwardYaw": -6.27,
   "yaw": 168.34,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": -12.8,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9E7E3043_9065_FEF9_41C4_869E55D4A60B",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -41.05,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9FA97F0E_9065_E288_41C7_7654C8161C1D",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8371F_8644_A592_41B8_E65273BF2BDE",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "items": [
  {
   "begin": "this.MainViewerMapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_968B4330_867E_E938_41D3_3E0E0053A7B8",
   "player": "this.MainViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_9EB50CE6_9065_E7BB_41D0_BAD584168D98",
 "class": "PlayList"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9471B_8644_A592_41CD_A4A4B84606FC",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AA571B_8644_A592_41B5_35C913761E32",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8171E_8644_A592_41DB_262970583EBA",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9971C_8644_A596_41DE_544B0B4AF9F7",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "IMG_20260414_121320_00_080",
 "id": "panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D",
 "class": "Panorama",
 "overlays": [
  "this.overlay_9613614D_8644_BDF6_41C0_BBE2771244FF",
  "this.overlay_9430F716_8645_A593_41DF_101C0FB34DE4"
 ],
 "partial": false,
 "hfov": 360,
 "pitch": 0,
 "adjacentPanoramas": [
  {
   "backwardYaw": 2.15,
   "yaw": -177.08,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_t.jpg",
 "hfovMax": 130
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FFDED2_8647_DB79_41DA_A292C12355A3",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8C71E_8644_A592_41D5_D3B6C7367805",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9171C_8644_A596_41E0_4864872E8ECD",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AAE71C_8644_A596_41C8_5ABF7E314194",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8971E_8644_A592_41DB_1F2CD566AD7C",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8E71E_8644_A592_41D5_8B0DB907EEB9",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8771F_8644_A592_41C4_E32F8392D43E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -12.25,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9FCF3EC4_9065_E3FF_41DE_5F4A1BDA7B98",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "items": [
  {
   "media": "this.panorama_730DE196_795A_3333_41DD_463039028651",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_94F86ECF_8647_DB68_41C8_19B6FE820ABB, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_94F8BED0_8647_DB78_41D4_54AE55BAB407, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_94F89ED0_8647_DB78_41C5_8E37D09E11F4, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_94F8FED0_8647_DB78_41E0_575030086EA8, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_730DE196_795A_3333_41DD_463039028651_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true, -1, this.effect_94F87ECF_8647_DB68_418E_38C72AE8EBD5, 'showEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_94F84ECF_8647_DB68_41BD_5F098DFE5B26, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_94F8AED0_8647_DB78_41DE_6C57DA00A499, 'hideEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_94F88ED0_8647_DB78_41E0_A315401F8875, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_94F8DED0_8647_DB78_41D2_CC7969AD0BEF, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_94FF3ED0_8647_DB78_41D4_89B86F7B6EAE, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_94FF7ED0_8647_DB78_41D7_B0B87B45161A, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_94FF4ED2_8647_DB78_41D9_C6715B9DA0BC, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_94F8EED0_8647_DB78_41C3_1F4788D12528, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true, -1, this.effect_94F8CED0_8647_DB78_41BF_BEA7D5C1EF26, 'showEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_94FF0ED0_8647_DB78_41CC_6274EFB9D323, 'hideEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_94FF5ED0_8647_DB78_41DF_6A3961770288, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_94FF9ED2_8647_DB78_41D7_DDC39EC7D801, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_94FFFED2_8647_DB78_41D2_EDC883859FB7, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_94FFDED2_8647_DB79_41DA_A292C12355A3, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_94FE3ED3_8647_DB78_41D2_BBB08487BCB2, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_94FFAED2_8647_DB78_41D2_A95FF4AED272, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true, -1, this.effect_94FF8ED2_8647_DB78_41C3_DEE56AC03EFF, 'showEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_94FFEED2_8647_DB78_41D9_A8678B412BE8, 'hideEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_94FFCED3_8647_DB78_41C4_D861B1825371, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_94F88ED3_8647_DB78_41A5_5927605BC39D, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_94F8EED3_8647_DB78_41DE_E1E2A3D6C485, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_94F8CED3_8647_DB78_41C5_5CD6DF83E36E, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_94FF0ED5_8647_DB78_41D0_D9D7E81F8208, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_94F89ED3_8647_DB78_41DB_96E54F9FBB8F, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true, -1, this.effect_94F8FED3_8647_DB78_41E0_040CE0D39935, 'showEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_94F8DED3_8647_DB78_41D9_E50F048D2ECF, 'hideEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_94FF2ED5_8647_DB78_41CD_81D3FD1EB50D, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97AA3719_8644_A59E_41C3_50CFE190EF41, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97AAD719_8644_A59E_41CF_200A8C589095, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97AAA71B_8644_A592_41BF_EF22D380EFFE, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A9471B_8644_A592_41CD_A4A4B84606FC, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97AA7719_8644_A59E_41D5_F9043E3F73C9, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true, -1, this.effect_97AAC719_8644_A59E_41D4_220A7276A86B, 'showEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97AAE71B_8644_A592_41C1_056115F5BF8C, 'hideEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97AAB71B_8644_A592_41CF_3823FA078541, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A9D71B_8644_A592_41DE_208194F8A43F, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97AA571B_8644_A592_41B5_35C913761E32, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97AA171B_8644_A592_41B9_53168EAB56D3, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97AAE71C_8644_A596_41C8_5ABF7E314194, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A9371B_8644_A592_41D0_6FC6B2B7066E, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97AA471B_8644_A592_41C2_625C06D5075B, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true, -1, this.effect_97AA771B_8644_A592_41DD_8B138D73C284, 'showEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97AA371B_8644_A592_41D9_D0BF8EB9F3A4, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A9671C_8644_A596_41D7_A9828942BC4E, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A9371C_8644_A596_41C0_F60F44C6C67D, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A9D71C_8644_A596_41BC_A570E9D67183, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A9971C_8644_A596_41DE_544B0B4AF9F7, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97AAB71C_8644_A596_41E0_4A89CFC68E15, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A9171C_8644_A596_41E0_4864872E8ECD, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true, -1, this.effect_97A9C71C_8644_A596_41C2_AA5601532121, 'showEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A9E71C_8644_A596_41D1_5660488F097B, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A8171E_8644_A592_41DB_262970583EBA, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A8C71E_8644_A592_41D5_D3B6C7367805, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A8971E_8644_A592_41DB_1F2CD566AD7C, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A7571E_8644_A592_41C8_A4BA8490F028, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A8771C_8644_A596_419E_D33F7C71A316, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A8271E_8644_A592_41D5_00F3CCADB8E6, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true, -1, this.effect_97A8E71E_8644_A592_41D5_8B0DB907EEB9, 'showEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A8B71E_8644_A592_41C8_9E0B3D590548, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A7C71E_8644_A592_41C5_12B32CEC1BEF, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A8771F_8644_A592_41C4_E32F8392D43E, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A8371F_8644_A592_41B8_E65273BF2BDE, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A8E71F_8644_A592_41C7_C83D30FCB6BF, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A7371E_8644_A592_41E0_7876BBD8657A, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A8671E_8644_A592_41D5_495A0BE30924, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true, -1, this.effect_97A8171F_8644_A592_41D3_30E1AE7A412A, 'showEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A8D71F_8644_A592_41D6_2D0DBB0C05C1, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A7071F_8644_A592_41CA_78B2AE9CE71E, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A7C720_8644_A5AE_41D8_108F9B1A8435, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A7F720_8644_A5AE_41DC_10EA9D01CF8F, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A79720_8644_A5AE_41C0_7DAA7B81022E, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A7471F_8644_A592_41DB_4ECC5BF30F40, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A71720_8644_A5AE_41DE_2B665E702BCC, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true, -1, this.effect_97A7D720_8644_A5AE_41BB_E30542F63037, 'showEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A78720_8644_A5AE_41D1_AEE82A22B63B, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A62722_8644_A5AD_41DC_B5F51B3FDC1B, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A6E722_8644_A5AD_41C9_D1BF1947A9AA, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A6A722_8644_A5AD_41E0_AC3E71368873, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A56722_8644_A5AD_41E0_C2CBE067618D, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A67721_8644_A5AE_41CC_924C156F487D, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A6D722_8644_A5AD_41DE_38B4AC595904, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A6F722_8644_A5AD_41C0_4747DC944108, 'hideEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true, -1, this.effect_97A54722_8644_A5AD_41CA_A33D12AA37D6, 'showEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A7A722_8644_A5AD_41BF_343C3F50FE70, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A67723_8644_A5B2_41C3_F6D68539D6F4, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A63723_8644_A5B2_41AC_6C7BCC32AB90, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A6E723_8644_A5B2_41B3_CD22027801C9, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A52722_8644_A5AD_41DF_0B973742E505, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A65722_8644_A5AD_41B5_DE4F385071A7, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A61723_8644_A5B2_41C8_9ADB02D5367D, 'hideEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true, -1, this.effect_97A6D723_8644_A5B2_41D6_9023C33C762E, 'showEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D",
   "end": "this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A50723_8644_A5B2_41BC_8488D91441C0, 'hideEffect', false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A5D723_8644_A5B2_41D5_7A61202EBEEF, 'hideEffect', false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A5F723_8644_A5B2_41DA_0FA798B83203, 'hideEffect', false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false, -1, this.effect_97A44725_8644_A5B7_41DE_93BE6A2F7F99, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, true); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, true); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, true); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true)",
   "camera": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13); this.keepComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false); this.setComponentVisibility(this.Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8, false, -1, this.effect_97A54723_8644_A5B2_41B3_3C68C0E4F2C6, 'hideEffect', false); this.keepComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false); this.setComponentVisibility(this.Image_9639BEA8_8373_602E_41D6_D0D490E0FE32, false, -1, this.effect_97A52723_8644_A5B2_41D6_AD243B3FE42C, 'hideEffect', false); this.keepComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false); this.setComponentVisibility(this.Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128, false, -1, this.effect_97A5E723_8644_A5B2_41B2_EC98779EDC99, 'hideEffect', false); this.keepComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, false); this.setComponentVisibility(this.Image_96BE57AC_8377_A025_41D3_EB7473802859, true, -1, this.effect_97A59723_8644_A5B2_41D3_690CCFE7F28A, 'showEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C",
   "end": "this.trigger('tourEnded')",
   "camera": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 0)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A6D723_8644_A5B2_41D6_9023C33C762E",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "items": [
  {
   "begin": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "player": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_9EB5ECE4_9065_E7BF_41E0_41311C02FBC1",
 "class": "PlayList"
},
{
 "initialPosition": {
  "yaw": -24.08,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F88AF4A_9065_E28B_41C2_1CF0785C7FEC",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F87ECF_8647_DB68_418E_38C72AE8EBD5",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A63723_8644_A5B2_41AC_6C7BCC32AB90",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A78720_8644_A5AE_41D1_AEE82A22B63B",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FF8ED2_8647_DB78_41C3_DEE56AC03EFF",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "levels": [
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A73D6E_799B_8B72_41CE_4FA01B8845E6",
 "class": "ImageResource"
},
{
 "initialPosition": {
  "yaw": 106.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9E73F010_9065_FE98_41E1_B292F7DF6C0A",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -31.27,
  "class": "PanoramaCameraPosition",
  "pitch": -5.94
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_732A663F_795A_1172_41DA_08FB976B5F29_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9C71C_8644_A596_41C2_AA5601532121",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A67721_8644_A5AE_41CC_924C156F487D",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "items": [
  {
   "begin": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "player": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_9EB56CE6_9065_E7BB_41D0_B96AFC6C67FF",
 "class": "PlayList"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A54722_8644_A5AD_41CA_A33D12AA37D6",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A52722_8644_A5AD_41DF_0B973742E505",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A79720_8644_A5AE_41C0_7DAA7B81022E",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "levels": [
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A58D6B_799B_8B72_419E_B70A85939243",
 "class": "ImageResource"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A7A722_8644_A5AD_41BF_343C3F50FE70",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94FFFED2_8647_DB78_41D2_EDC883859FB7",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A7D720_8644_A5AE_41BB_E30542F63037",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -104.44,
  "class": "PanoramaCameraPosition",
  "pitch": -11.57
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 148.69,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9FFF6EA1_9065_E3B8_41BC_B5CA9A11AA03",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AAA71B_8644_A592_41BF_EF22D380EFFE",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -175.86,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_766E42E3_798D_9971_41D2_BFAC812D47E6",
 "image": {
  "levels": [
   {
    "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 2.16,
 "hideEasing": "cubic_out",
 "hfov": 3.36
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -162.29,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656",
 "image": {
  "levels": [
   {
    "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -4.59,
 "hideEasing": "cubic_out",
 "hfov": 3.35
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_t.jpg",
   "left": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Dekanat",
 "id": "panorama_73C3C913_795A_1332_418B_6DB82AA86B9A",
 "class": "Panorama",
 "overlays": [
  "this.overlay_681727A8_796A_7F1E_41C2_BEB45CEFAA0B",
  "this.overlay_68A675EA_796E_1312_41A3_B4ACF60DA207",
  "this.overlay_68CE7222_796E_1113_41C3_DD63083DDABD",
  "this.overlay_6B4A4D7D_796E_33F6_41D7_F12FEBCA2C46",
  "this.overlay_6BC6EB56_796B_F732_4183_7A1A9A48BBB5",
  "this.overlay_6A041E4C_796A_3116_41C8_9F834E2E19F2",
  "this.overlay_68B27D64_796A_1316_41C8_E346A4AD51F0",
  "this.overlay_6BF1CD88_796A_131E_41AC_5E6FF5DFE5A9",
  "this.overlay_68B8F513_796A_1331_41D0_9D2EB2ED8709",
  "this.overlay_6B1264FC_796A_72F6_41CC_5783E166F811",
  "this.overlay_6BC4A1DA_796A_1332_41B3_A7D8690C8AD3",
  "this.overlay_6A7F8FB9_796A_2F7E_41D3_42123AC4714D",
  "this.overlay_6A178AD7_796A_3131_41C7_FB76A3DDFED2",
  "this.overlay_6B275282_7969_F112_41C1_930CCA9CE5E4",
  "this.overlay_6AB40376_7966_37F2_41BB_91B69025F530",
  "this.overlay_6D509E9D_7966_1131_41C6_4DC442A2A994",
  "this.popup_74647F32_798A_88D3_41B8_340BE1EA3095",
  "this.popup_77272795_798A_87D1_41DC_5158A2CBB751",
  "this.popup_762D2A32_798B_88D3_41D5_560043672137",
  "this.popup_76355946_798B_88B2_41DD_AFBF91D1320D",
  "this.popup_763FC8FB_798A_8951_41DA_C940055C8CA1",
  "this.popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656",
  "this.popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1",
  "this.popup_766E42E3_798D_9971_41D2_BFAC812D47E6",
  "this.popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72",
  "this.popup_76843F65_798E_8771_41BB_82610C86C03A",
  "this.overlay_88370818_8647_6B9E_41C5_6707AC2697D3",
  "this.overlay_88E9FD3A_8644_E592_41C5_94A6DAE5EEAB"
 ],
 "partial": false,
 "hfov": 360,
 "audios": [
  "this.audio_697E5691_798A_79D1_41A1_2D79992CAD7C"
 ],
 "adjacentPanoramas": [
  {
   "backwardYaw": 138.95,
   "yaw": -73.87,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  }
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_t.jpg",
 "hfovMax": 130,
 "pitch": 0
},
{
 "initialPosition": {
  "yaw": 86.93,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_806AEF7A_9065_E28B_41E1_3066EDAFAC10",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AA771B_8644_A592_41DD_8B138D73C284",
 "class": "FadeInEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AAB71C_8644_A596_41E0_4A89CFC68E15",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_94F86ECF_8647_DB68_41C8_19B6FE820ABB",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -4.86,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9E6F0FF9_9065_E189_41DD_958221240977",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AAB71B_8644_A592_41CF_3823FA078541",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AA371B_8644_A592_41D9_D0BF8EB9F3A4",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": -81.93,
  "class": "PanoramaCameraPosition",
  "pitch": -3.44
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_732C4028_795E_111F_41D2_D52E4FD149C5_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A65722_8644_A5AD_41B5_DE4F385071A7",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "initialPosition": {
  "yaw": 156.46,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F454D7A_9065_E68B_41DC_CE536B6FB9FB",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -173.36,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9F1D3E56_9065_E29B_41D4_3BC762E116C5",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -11.66,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "restartMovementOnUserInteraction": false,
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_9FD96EEC_9065_E38F_41B7_8AF93D09507D",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -155,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_76355946_798B_88B2_41DD_AFBF91D1320D",
 "image": {
  "levels": [
   {
    "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -6.19,
 "hideEasing": "cubic_out",
 "hfov": 3.34
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A6E722_8644_A5AD_41C9_D1BF1947A9AA",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8271E_8644_A592_41D5_00F3CCADB8E6",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97AAD719_8644_A59E_41CF_200A8C589095",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9D71C_8644_A596_41BC_A570E9D67183",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A71720_8644_A5AE_41DE_2B665E702BCC",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A8E71F_8644_A592_41C7_C83D30FCB6BF",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "items": [
  {
   "begin": "this.MainViewerMapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_968B4330_867E_E938_41D3_3E0E0053A7B8",
   "player": "this.MainViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_9EB5ACE4_9065_E7BF_41DC_DEDD2E0ACD74",
 "class": "PlayList"
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A9D71B_8644_A592_41DE_208194F8A43F",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A61723_8644_A5B2_41C8_9ADB02D5367D",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "easing": "cubic_in_out",
 "id": "effect_97A54723_8644_A5B2_41B3_3C68C0E4F2C6",
 "class": "FadeOutEffect",
 "duration": 1000
},
{
 "paddingLeft": 0,
 "progressBarBorderSize": 0,
 "id": "MainViewer",
 "width": "100%",
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipShadowOpacity": 1,
 "playbackBarBorderRadius": 0,
 "playbackBarHeadShadowVerticalLength": 0,
 "toolTipFontStyle": "normal",
 "playbackBarProgressBorderColor": "#000000",
 "minHeight": 50,
 "toolTipFontFamily": "Arial",
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadBorderRadius": 0,
 "progressLeft": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "playbackBarBorderSize": 0,
 "transitionDuration": 500,
 "paddingRight": 0,
 "minWidth": 100,
 "playbackBarBackgroundOpacity": 1,
 "toolTipShadowVerticalLength": 0,
 "height": "100%",
 "toolTipFontColor": "#606060",
 "playbackBarHeadBorderColor": "#000000",
 "vrPointerSelectionColor": "#FF6600",
 "toolTipBackgroundColor": "#FFFFFF",
 "class": "ViewerArea",
 "playbackBarHeadShadowHorizontalLength": 0,
 "playbackBarHeadShadowColor": "#000000",
 "toolTipShadowHorizontalLength": 0,
 "borderSize": 0,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressBarBackgroundColorDirection": "vertical",
 "progressBottom": 0,
 "progressHeight": 10,
 "playbackBarHeadShadow": true,
 "shadow": false,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "toolTipPaddingRight": 6,
 "playbackBarHeadShadowOpacity": 0.7,
 "toolTipBorderSize": 1,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "vrPointerColor": "#FFFFFF",
 "toolTipDisplayTime": 600,
 "progressBarOpacity": 1,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "transitionMode": "fade_out_fade_in",
 "displayTooltipInTouchScreens": true,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "progressBorderRadius": 0,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadHeight": 15,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "progressBarBorderColor": "#000000",
 "toolTipBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBackgroundColorDirection": "vertical",
 "toolTipShadowSpread": 0,
 "toolTipShadowBlurRadius": 3,
 "playbackBarBottom": 5,
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "playbackBarHeadOpacity": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "paddingTop": 0,
 "progressBorderColor": "#000000",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": "1.11vmin",
 "toolTipTextShadowBlurRadius": 3,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipShadowColor": "#333333",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "data": {
  "name": "Main Viewer"
 },
 "playbackBarHeight": 10,
 "playbackBarHeadWidth": 6,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "playbackBarRight": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 990,
 "maxWidth": 1211,
 "id": "Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A",
 "left": 0,
 "width": 192,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "url": "skin/Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A.png",
 "minHeight": 1,
 "propagateClick": false,
 "top": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 159,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "if(!this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22.get('visible')){ this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, true, 0, null, null, false) } else { this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, false, 0, null, null, false) }",
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Map_Kecil"
 },
 "shadow": false,
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 500,
 "maxWidth": 2000,
 "id": "Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8",
 "backgroundOpacity": 0,
 "width": 364,
 "right": 0,
 "borderRadius": 0,
 "url": "skin/Image_8CAB39C2_8334_E062_4192_9683C5D9B1E8.png",
 "minHeight": 1,
 "propagateClick": false,
 "top": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Pintu_Masuk"
 },
 "shadow": false,
 "visible": false,
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 500,
 "maxWidth": 2000,
 "id": "Image_9639BEA8_8373_602E_41D6_D0D490E0FE32",
 "backgroundOpacity": 0,
 "width": 364,
 "right": 0.2,
 "borderRadius": 0,
 "url": "skin/Image_9639BEA8_8373_602E_41D6_D0D490E0FE32.png",
 "minHeight": 1,
 "propagateClick": false,
 "top": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Jalan_Utama"
 },
 "shadow": false,
 "visible": false,
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 500,
 "maxWidth": 2000,
 "id": "Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128",
 "backgroundOpacity": 0,
 "width": 364,
 "right": 0,
 "borderRadius": 0,
 "url": "skin/Image_9611EB0B_8374_A1E2_41BA_DA3F3DCB8128.png",
 "minHeight": 1,
 "propagateClick": false,
 "top": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Jalan_Lorong"
 },
 "shadow": false,
 "visible": false,
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 500,
 "maxWidth": 2000,
 "id": "Image_96BE57AC_8377_A025_41D3_EB7473802859",
 "backgroundOpacity": 0,
 "width": 364,
 "right": -0.2,
 "borderRadius": 0,
 "url": "skin/Image_96BE57AC_8377_A025_41D3_EB7473802859.png",
 "minHeight": 1,
 "propagateClick": false,
 "top": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Gedung A"
 },
 "shadow": false,
 "visible": false,
 "paddingLeft": 0
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_995DA95F_88CD_80C1_41DE_FDAFA4A0A41E",
 "backgroundOpacity": 0,
 "width": 115.05,
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_995D095F_88CD_80C1_417B_8E79784ADDC5",
  "this.Container_995D295F_88CD_80C1_41D5_A962D030C944"
 ],
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "overflow": "visible",
 "minHeight": 1,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "bottom": "0%",
 "scrollBarWidth": 10,
 "height": 380.15,
 "minWidth": 1,
 "layout": "absolute",
 "class": "Container",
 "paddingTop": 0,
 "paddingBottom": 0,
 "gap": 10,
 "borderSize": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Icon"
 },
 "shadow": false,
 "paddingLeft": 0
},
{
 "paddingLeft": 0,
 "progressBarBorderSize": 0,
 "id": "ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
 "left": "5%",
 "playbackBarProgressBorderRadius": 0,
 "toolTipShadowOpacity": 1,
 "right": "5%",
 "playbackBarBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontStyle": "normal",
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadShadowVerticalLength": 0,
 "minHeight": 1,
 "toolTipFontFamily": "Arial",
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadBorderRadius": 0,
 "progressLeft": 0,
 "transitionDuration": 500,
 "paddingRight": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipShadowVerticalLength": 0,
 "playbackBarBorderSize": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "minWidth": 1,
 "playbackBarBackgroundOpacity": 1,
 "toolTipFontColor": "#606060",
 "toolTipShadowHorizontalLength": 0,
 "vrPointerSelectionColor": "#FF6600",
 "borderSize": 0,
 "class": "ViewerArea",
 "playbackBarHeadShadowHorizontalLength": 0,
 "playbackBarHeadShadowColor": "#000000",
 "toolTipBackgroundColor": "#F6F6F6",
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "vrPointerSelectionTime": 2000,
 "progressBarBackgroundColorDirection": "vertical",
 "progressBottom": 2,
 "progressHeight": 10,
 "playbackBarHeadShadow": true,
 "shadow": false,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "toolTipPaddingRight": 6,
 "playbackBarHeadShadowOpacity": 0.7,
 "toolTipBorderSize": 1,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "vrPointerColor": "#FFFFFF",
 "toolTipDisplayTime": 600,
 "progressBarOpacity": 1,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "transitionMode": "blending",
 "displayTooltipInTouchScreens": true,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "progressBorderRadius": 0,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "playbackBarLeft": 0,
 "playbackBarHeadHeight": 15,
 "top": "5%",
 "playbackBarHeadShadowBlurRadius": 3,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "bottom": "5%",
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "progressBarBorderColor": "#0066FF",
 "toolTipBorderColor": "#767676",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBackgroundColorDirection": "vertical",
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "playbackBarBottom": 0,
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "toolTipShadowBlurRadius": 3,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "paddingTop": 0,
 "progressBorderColor": "#FFFFFF",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": 12,
 "toolTipTextShadowBlurRadius": 3,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "click": "this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, false, 0, null, null, false)",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipShadowColor": "#333333",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "data": {
  "name": "map_besar"
 },
 "playbackBarHeight": 10,
 "visible": false,
 "toolTipFontWeight": "normal",
 "playbackBarBackgroundColorDirection": "vertical",
 "playbackBarHeadWidth": 6,
 "playbackBarProgressBorderSize": 0,
 "playbackBarRight": 0
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978",
 "left": "0%",
 "width": "100%",
 "scrollBarVisible": "rollOver",
 "backgroundOpacity": 0.77,
 "overflow": "scroll",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "propagateClick": false,
 "minHeight": 1,
 "scrollBarWidth": 10,
 "top": "0%",
 "paddingRight": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "absolute",
 "height": "100%",
 "borderSize": 0,
 "class": "Container",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "gap": 10,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Container9750"
 },
 "shadow": false,
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 949,
 "maxWidth": 1263,
 "id": "Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F",
 "left": "11.73%",
 "backgroundOpacity": 0,
 "right": "10.83%",
 "borderRadius": 0,
 "url": "skin/Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F.png",
 "propagateClick": false,
 "minHeight": 1,
 "top": "0%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "0.08%",
 "minWidth": 1,
 "borderSize": 0,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "this.setComponentVisibility(this.Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978, false, 0, null, null, false); this.setComponentVisibility(this.Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F, false, 0, null, null, false)",
 "scaleMode": "fit_inside",
 "data": {
  "name": "Image4661"
 },
 "shadow": false,
 "paddingLeft": 0
},
{
 "id": "veilPopupPanorama",
 "left": 0,
 "backgroundOpacity": 0.55,
 "right": 0,
 "borderRadius": 0,
 "backgroundColorRatios": [
  0
 ],
 "propagateClick": false,
 "minHeight": 0,
 "top": 0,
 "paddingRight": 0,
 "bottom": 0,
 "backgroundColor": [
  "#000000"
 ],
 "minWidth": 0,
 "borderSize": 0,
 "class": "UIComponent",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "showEffect": {
  "duration": 350,
  "class": "FadeInEffect",
  "easing": "cubic_in_out"
 },
 "shadow": false,
 "visible": false,
 "data": {
  "name": "UIComponent3960"
 },
 "paddingLeft": 0
},
{
 "id": "zoomImagePopupPanorama",
 "left": 0,
 "backgroundOpacity": 1,
 "right": 0,
 "borderRadius": 0,
 "backgroundColorRatios": [],
 "propagateClick": false,
 "minHeight": 0,
 "top": 0,
 "paddingRight": 0,
 "bottom": 0,
 "backgroundColor": [],
 "minWidth": 0,
 "borderSize": 0,
 "class": "ZoomImage",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "scaleMode": "custom",
 "data": {
  "name": "ZoomImage3961"
 },
 "shadow": false,
 "visible": false,
 "paddingLeft": 0
},
{
 "textDecoration": "none",
 "fontFamily": "Arial",
 "horizontalAlign": "center",
 "id": "closeButtonPopupPanorama",
 "backgroundOpacity": 0.3,
 "fontColor": "#FFFFFF",
 "shadowColor": "#000000",
 "right": 10,
 "iconHeight": 20,
 "borderRadius": 0,
 "iconColor": "#000000",
 "backgroundColorRatios": [
  0,
  0.1,
  1
 ],
 "propagateClick": false,
 "minHeight": 0,
 "top": 10,
 "verticalAlign": "middle",
 "rollOverIconColor": "#666666",
 "paddingRight": 5,
 "pressedIconColor": "#888888",
 "iconBeforeLabel": true,
 "backgroundColor": [
  "#DDDDDD",
  "#EEEEEE",
  "#FFFFFF"
 ],
 "borderColor": "#000000",
 "minWidth": 0,
 "mode": "push",
 "fontSize": "1.29vmin",
 "class": "CloseButton",
 "paddingTop": 5,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 5,
 "label": "",
 "fontStyle": "normal",
 "borderSize": 0,
 "iconLineWidth": 5,
 "gap": 5,
 "layout": "horizontal",
 "showEffect": {
  "duration": 350,
  "class": "FadeInEffect",
  "easing": "cubic_in_out"
 },
 "shadow": false,
 "iconWidth": 20,
 "visible": false,
 "data": {
  "name": "CloseButton3962"
 },
 "shadowBlurRadius": 6,
 "shadowSpread": 1,
 "cursor": "hand",
 "paddingLeft": 5,
 "fontWeight": "normal"
},
{
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": true,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "minWidth": 1,
 "mode": "toggle",
 "class": "IconButton",
 "paddingTop": 0,
 "pressedIconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48_pressed.png",
 "paddingBottom": 0,
 "borderSize": 0,
 "iconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48.png",
 "transparencyActive": true,
 "shadow": false,
 "data": {
  "name": "IconButton MUTE"
 },
 "pressedRollOverIconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48_pressed_rollover.png",
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": true,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "minWidth": 1,
 "mode": "toggle",
 "class": "IconButton",
 "paddingTop": 0,
 "pressedIconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA_pressed.png",
 "paddingBottom": 0,
 "borderSize": 0,
 "iconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA.png",
 "transparencyActive": true,
 "shadow": false,
 "data": {
  "name": "IconButton FULLSCREEN"
 },
 "pressedRollOverIconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA_pressed_rollover.png",
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_1_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 171.17,
   "hfov": 8.39,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.45
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22, this.camera_9F572D9D_9065_E189_41CB_88AAC24C0E58); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B5BA805_797E_3116_41D9_336B1C51E842",
   "pitch": -14.45,
   "yaw": 171.17,
   "hfov": 8.39,
   "distance": 100
  }
 ],
 "id": "overlay_69932A6F_796A_1112_41C9_9F6D384F1E64",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -86.07,
   "hfov": 10.31,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 28.47
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_9E7EC8FA_84F7_6022_41E0_59ED03396337, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_95B43A32_85C2_FB38_41D3_17D705E462BC",
   "pitch": 28.47,
   "yaw": -86.07,
   "hfov": 10.31,
   "distance": 100
  }
 ],
 "id": "overlay_9CF1643E_84FC_A022_41C2_6B0D01B302FC",
 "data": {
  "label": "Circle Point 01"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -145.66,
   "hfov": 7.73,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 11.92
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_9DED682A_84F5_602D_41DB_E83E83F08020, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_9E7C08FC_84F7_6026_41D0_7EB56A141B4E, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_95B44A32_85C2_FB38_41CA_DB14B6C92A82",
   "pitch": 11.92,
   "yaw": -145.66,
   "hfov": 7.73,
   "distance": 100
  }
 ],
 "id": "overlay_9CFC55A8_84F3_E02D_41DF_C645EECB896C",
 "data": {
  "label": "Circle Point 01"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "bleachingDistance": 0.4,
 "yaw": 153.34,
 "pitch": 75.93,
 "bleaching": 0.7,
 "id": "overlay_8530E856_88BF_80C3_41BD_7ADD1C8BAA0E",
 "class": "LensFlarePanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -90.51,
   "hfov": 8.4,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.17
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20, this.camera_9E4DC074_9065_FE9F_41CE_A2C6BC6AE58D); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635CCFDA_795E_2F33_41A5_C98D48ADF341",
   "pitch": -14.17,
   "yaw": -90.51,
   "hfov": 8.4,
   "distance": 100
  }
 ],
 "id": "overlay_685CECFA_797A_12F3_41CA_284AB39877D8",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 109.76,
   "hfov": 8.55,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -9.47
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B, this.camera_9E44B05B_9065_FE89_41D0_A5DC4588907C); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635CFFDA_795E_2F30_41DA_FB816E8C6E40",
   "pitch": -9.47,
   "yaw": 109.76,
   "hfov": 8.55,
   "distance": 100
  }
 ],
 "id": "overlay_6B19834E_797A_3712_41C2_6C2619E66D7D",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 158.68,
   "hfov": 7.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.11
  }
 ],
 "areas": [
  {
   "toolTip": "Mushola Ulul Albab FKIP UNILA",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 158.68,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.11,
   "hfov": 7.87
  }
 ],
 "id": "overlay_9303F95E_8642_F968_41D4_144496208BD4",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 156.13,
   "hfov": 8.11,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -20.6
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7334C51E_795E_1332_41D3_A11F441094B5, this.camera_9F1D3E56_9065_E29B_41D4_3BC762E116C5); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F7FDE_795E_2F33_41D6_06554C7A1867",
   "pitch": -20.6,
   "yaw": 156.13,
   "hfov": 8.11,
   "distance": 100
  }
 ],
 "id": "overlay_683C2011_7967_F10E_41DB_64D0D456C23A",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -113.93,
   "hfov": 8.38,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.64
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733590C3_795E_F112_41B8_CB3EED805644, this.camera_9F13DE2F_9065_E289_41BD_37C8ADAA40D6); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F1FDE_795E_2F33_41DA_78B8C5DC5152",
   "pitch": -14.64,
   "yaw": -113.93,
   "hfov": 8.38,
   "distance": 100
  }
 ],
 "id": "overlay_6BAA75D6_7966_3333_4175_3ACF70D7C37A",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_2_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 66.82,
   "hfov": 4.49,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -0.92
  }
 ],
 "areas": [
  {
   "toolTip": "Gedung B",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 66.82,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_2_0.png",
      "width": 148,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -0.92,
   "hfov": 4.49
  }
 ],
 "id": "overlay_932B97D5_8642_6978_41C9_F823D61BA3D2",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_3_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -24,
   "hfov": 4.49,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -0.92
  }
 ],
 "areas": [
  {
   "toolTip": "Gedung H",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -24,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_3_0.png",
      "width": 148,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -0.92,
   "hfov": 4.49
  }
 ],
 "id": "overlay_93B8BEC8_8642_DB68_41D1_3E39C7C3A04C",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": true,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "minWidth": 1,
 "mode": "toggle",
 "class": "IconButton",
 "paddingTop": 0,
 "pressedIconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70_pressed.png",
 "paddingBottom": 0,
 "borderSize": 0,
 "iconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70.png",
 "transparencyActive": true,
 "shadow": false,
 "data": {
  "name": "IconButton HS "
 },
 "pressedRollOverIconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70_pressed_rollover.png",
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "minHeight": 1,
 "propagateClick": true,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "minWidth": 1,
 "mode": "toggle",
 "class": "IconButton",
 "paddingTop": 0,
 "pressedIconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30_pressed.png",
 "paddingBottom": 0,
 "borderSize": 0,
 "iconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30.png",
 "transparencyActive": true,
 "shadow": false,
 "data": {
  "name": "IconButton GYRO"
 },
 "pressedRollOverIconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30_pressed_rollover.png",
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
 "backgroundOpacity": 0,
 "width": 58,
 "borderRadius": 0,
 "rollOverIconURL": "skin/IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D_rollover.png",
 "minHeight": 1,
 "propagateClick": true,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "minWidth": 1,
 "mode": "push",
 "class": "IconButton",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "iconURL": "skin/IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D.png",
 "transparencyActive": true,
 "shadow": false,
 "data": {
  "name": "IconButton VR"
 },
 "cursor": "hand",
 "paddingLeft": 0
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -23.54,
   "hfov": 8.56,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -8.99
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22, this.camera_9F988F62_9065_E2BB_41DD_66F7F1E4557C); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635DAFD9_795E_2F3E_41D6_CA74B5B0B269",
   "pitch": -8.99,
   "yaw": -23.54,
   "hfov": 8.56,
   "distance": 100
  }
 ],
 "id": "overlay_68329017_797E_1132_41D9_4A43DED4B69B",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 155.92,
   "hfov": 8.41,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -13.94
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B, this.camera_806AEF7A_9065_E28B_41E1_3066EDAFAC10); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635C5FDA_795E_2F33_41D7_4B6062A03CFE",
   "pitch": -13.94,
   "yaw": 155.92,
   "hfov": 8.41,
   "distance": 100
  }
 ],
 "id": "overlay_6818F1F7_797E_32F2_41BE_FF50D45EF3A8",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 63.98,
   "hfov": 7.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 0.34
  }
 ],
 "areas": [
  {
   "toolTip": "Area Gedung C, Gedung D, Gedung E, Gedung J",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 63.98,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 0.34,
   "hfov": 7.87
  }
 ],
 "id": "overlay_937CDF8B_864E_D9E8_41DD_D1826AB3A649",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -6.27,
   "hfov": 8.46,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -12.66
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20, this.camera_9FD96EEC_9065_E38F_41B7_8AF93D09507D); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F7FDC_795E_2F36_41B6_4A40B48B0C41",
   "pitch": -12.66,
   "yaw": -6.27,
   "hfov": 8.46,
   "distance": 100
  }
 ],
 "id": "overlay_6855F346_7979_F712_41DC_FE1424AD9605",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 175.14,
   "hfov": 8.32,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -16.14
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733590C3_795E_F112_41B8_CB3EED805644, this.camera_9FCF3EC4_9065_E3FF_41DE_5F4A1BDA7B98); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635C8FDD_795E_2F36_41B7_98CF95CFDBC5",
   "pitch": -16.14,
   "yaw": 175.14,
   "hfov": 8.32,
   "distance": 100
  }
 ],
 "id": "overlay_6BE39FDA_7966_6F33_41C1_757BAE53A703",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_1_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 23.98,
   "hfov": 7.19,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -5.8
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_730DE196_795A_3333_41DD_463039028651, this.camera_9F754D56_9065_E69B_4165_F059F2092E00); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B5B0806_797E_3113_41CD_D9A516E15044",
   "pitch": -5.8,
   "yaw": 23.98,
   "hfov": 7.19,
   "distance": 100
  }
 ],
 "id": "overlay_69895925_7966_7316_41D9_9483552DC1C3",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -147.24,
   "hfov": 6.56,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -8.94
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732897FE_795A_1EF2_41D2_232B328B8366, this.camera_9F454D7A_9065_E68B_41DC_CE536B6FB9FB); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_689AAD3B_799B_88D2_41C7_E62A0C715A11",
   "pitch": -8.94,
   "yaw": -147.24,
   "hfov": 6.56,
   "distance": 100
  }
 ],
 "id": "overlay_699EA298_7966_313F_41C7_796941606DFB",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 7063.87,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_0_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 6067.26
 },
 "image": {
  "x": 7063.87,
  "y": 6067.26,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_0.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9DD49349_905D_2289_41C2_711505566A19",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 7067.83,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_1_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 5770.17
 },
 "image": {
  "x": 7067.83,
  "y": 5770.17,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_1.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D32586D_905F_2E89_41DF_AB48C1123197",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 7068.49,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_2_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 4986.51
 },
 "image": {
  "x": 7068.49,
  "y": 4986.51,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_2.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9C80726A_905F_E28B_41DC_5A2758A06CD3",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 7067.17,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_3_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 3872.09
 },
 "image": {
  "x": 7067.17,
  "y": 3872.09,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_3.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9C80BE04_905C_E27F_41D8_164DCCD8B329",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 7108.77,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_4_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 3302.99
 },
 "image": {
  "x": 7108.77,
  "y": 3302.99,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_4.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D45A425_905D_26B9_41CA_1AA215B32AC1",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 7075.75,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_5_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2875.84
 },
 "image": {
  "x": 7075.75,
  "y": 2875.84,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_5.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9CB727E7_905C_E1B9_41CB_46A0C0B86BE6",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 6575.29,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_6_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2877.16
 },
 "image": {
  "x": 6575.29,
  "y": 2877.16,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_6.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D77C761_905B_22B8_41BB_FCBA9A8D5A51",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 5779.05,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_7_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2881.78
 },
 "image": {
  "x": 5779.05,
  "y": 2881.78,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_7.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D502A1F_9064_E289_41E0_FF5E12F0B8F0",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 5079.86,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_8_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2886.41
 },
 "image": {
  "x": 5079.86,
  "y": 2886.41,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_8.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9C8E8AFD_9065_2389_41D9_61645182ACC6",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 168.03,
  "x": 5077.88,
  "height": 189.77,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_9_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2613.08
 },
 "image": {
  "x": 5077.88,
  "y": 2613.08,
  "class": "HotspotMapOverlayImage",
  "width": 168.03,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_9.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 189.77
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D469102_9065_7E7B_41C0_A1FBB5AE6A1D",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 2.15,
   "hfov": 12.53,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 2.96
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D, this.camera_9E750029_9065_FE89_41D6_60A2C88136F8); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_96EA44CE_8644_A4F2_41CF_9897DDF02702",
   "pitch": 2.96,
   "yaw": 2.15,
   "hfov": 12.53,
   "distance": 100
  }
 ],
 "id": "overlay_8940EA49_864C_AFF1_41D8_B4C4C568CBE3",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -31.31,
   "hfov": 3.44,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -0.73
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C, this.camera_9E7E3043_9065_FEF9_41C4_869E55D4A60B); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -31.31,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_1_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -0.73,
   "hfov": 3.44
  }
 ],
 "id": "overlay_89AD2BF2_8643_EC92_41D5_B447BE9611BF",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 138.95,
   "hfov": 5.8,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 4.18
  }
 ],
 "areas": [
  {
   "toolTip": "Loket Administrasi Dekanat Gedung A",
   "click": "this.startPanoramaWithCamera(this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A, this.camera_9E73F010_9065_FE98_41E1_B292F7DF6C0A); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 138.95,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_2_0.png",
      "width": 192,
      "class": "ImageResourceLevel",
      "height": 203
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 4.18,
   "hfov": 5.8
  }
 ],
 "id": "overlay_955BD558_86DE_7862_4180_B86C82E09447",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -11.67,
   "hfov": 8.41,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -13.93
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4, this.camera_9E6BCFE0_9065_E1B7_41C5_DAA67A70F980); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635CAFDD_795E_2F36_41D2_BEB0E88516D2",
   "pitch": -13.93,
   "yaw": -11.67,
   "hfov": 8.41,
   "distance": 100
  }
 ],
 "id": "overlay_6820DD75_7966_F3F6_41CA_314629390F58",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 167.75,
   "hfov": 8.48,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -11.93
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D, this.camera_9E6F0FF9_9065_E189_41DD_958221240977); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F5FDD_795E_2F36_41D9_85312EC9FD0C",
   "pitch": -11.93,
   "yaw": 167.75,
   "hfov": 8.48,
   "distance": 100
  }
 ],
 "id": "overlay_6B75F511_7966_330E_41C1_69FB2EAB4368",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 6.64,
   "hfov": 8.64,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -4.04
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4, this.camera_9FED1E7B_9065_E289_41D2_2778909E1810); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F3FDE_795E_2F33_41D7_5E8DBEFB51E5",
   "pitch": -4.04,
   "yaw": 6.64,
   "hfov": 8.64,
   "distance": 100
  }
 ],
 "id": "overlay_682F5C78_7966_11FE_41CD_6C1B53783312",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -173.47,
   "hfov": 8.2,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.91
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635FEFDE_795E_2F33_41B7_DDF2FBD1D1FD",
   "pitch": -18.91,
   "yaw": -173.47,
   "hfov": 8.2,
   "distance": 100
  }
 ],
 "id": "overlay_6B7F6870_7966_11F0_41C8_0219E9813E08",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5469.35,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_0_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 4770.17
 },
 "image": {
  "x": 5464.92,
  "y": 4765.74,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_0.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8AF6F1FB_86BE_9826_41DF_680BEA8B32BD",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5468.47,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_1_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 4481.83
 },
 "image": {
  "x": 5464.04,
  "y": 4477.41,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_1.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8B86BCEE_86BD_883E_41D8_841EC407194A",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5469.35,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_2_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 3664.66
 },
 "image": {
  "x": 5464.92,
  "y": 3660.23,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_2.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8A30A893_86BD_88E6_41CC_EE41C868D6C1",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5470.24,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_3_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2569.34
 },
 "image": {
  "x": 5465.81,
  "y": 2564.91,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_3.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8BF835D7_86C2_B86E_41CB_E391DC95FF32",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5496.37,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_4_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1982.48
 },
 "image": {
  "x": 5491.5,
  "y": 1978.05,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_4.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8BDDB7D1_86C3_9862_41AE_DE6E25461693",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5483.08,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_5_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1579.43
 },
 "image": {
  "x": 5478.66,
  "y": 1575,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_5.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8A36AE74_86C2_8821_41AE_AD0882BA6A6D",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 4894.42,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_6_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1576.33
 },
 "image": {
  "x": 4890,
  "y": 1571.9,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_6.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8A606ACC_86C2_8862_41C5_317E8F31F303",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 4212.31,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_7_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1576.33
 },
 "image": {
  "x": 4207.88,
  "y": 1571.9,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_7.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8BCBF555_86C2_B862_41DB_F2F9E23733CF",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 3473.05,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_8_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1579.87
 },
 "image": {
  "x": 3468.62,
  "y": 1575.44,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_8.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8ADEAF82_86C6_88E6_41B1_C0D290E5EE79",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 3481.02,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_9_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1304.38
 },
 "image": {
  "x": 3476.59,
  "y": 1299.95,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_9.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8A3B9C44_86C6_8862_41D4_8056BF0DBDCE",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_0_0_0_map.gif",
      "width": 18,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 2.65,
   "hfov": 5.64,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -2.92
  }
 ],
 "areas": [
  {
   "toolTip": "Parkiran Khusus Karyawan/Staff FKIP Universitas Lampung",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 2.65,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_0_0.png",
      "width": 186,
      "class": "ImageResourceLevel",
      "height": 158
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.92,
   "hfov": 5.64
  }
 ],
 "id": "overlay_89BD788C_8644_AB76_4195_4E1FB4830A3A",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 167.2,
   "hfov": 3.44,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.49
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_9FFF6EA1_9065_E3B8_41BC_B5CA9A11AA03); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 167.2,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_1_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.49,
   "hfov": 3.44
  }
 ],
 "id": "overlay_96DAD402_8644_9B72_41D4_5BA2CCA6E182",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -93.07,
   "hfov": 8.59,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -7.45
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732897FE_795A_1EF2_41D2_232B328B8366, this.camera_9F88AF4A_9065_E28B_41C2_1CF0785C7FEC); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635C7FDA_795E_2F33_41A2_19F200E5D231",
   "pitch": -7.45,
   "yaw": -93.07,
   "hfov": 8.59,
   "distance": 100
  }
 ],
 "id": "overlay_684B771F_797A_7F32_41AA_B1E15F2F4080",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 87.61,
   "hfov": 8.45,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -12.94
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5, this.camera_9FB96F30_9065_E297_41D2_F8157F16CCA0); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635C1FDA_795E_2F33_41DC_CFBE2751C14C",
   "pitch": -12.94,
   "yaw": 87.61,
   "hfov": 8.45,
   "distance": 100
  }
 ],
 "id": "overlay_6B475171_797A_130E_41D9_189DA81B6886",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 29.45,
   "hfov": 7.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -2.49
  }
 ],
 "areas": [
  {
   "toolTip": "Mushola Ulul Albab FKIP UNILA",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 29.45,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.49,
   "hfov": 7.87
  }
 ],
 "id": "overlay_931E63E2_8641_A958_41DE_4882C8D7462C",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 55.11,
   "hfov": 7.46,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -7.95
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5, this.camera_9F301DE7_9065_E1B8_41B9_F6EA98943109); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_689B0D3C_799B_88D7_41DC_BB30D4A29647",
   "pitch": -7.95,
   "yaw": 55.11,
   "hfov": 7.46,
   "distance": 100
  }
 ],
 "id": "overlay_684C4536_797A_1373_41A7_98C1BBB267FD",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 168.34,
   "hfov": 8.14,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -20.06
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D, this.camera_9F009E0C_9065_E28F_41D4_290BBAF158EB); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635CBFDC_795E_2F36_41CC_CDE612ED63E9",
   "pitch": -20.06,
   "yaw": 168.34,
   "hfov": 8.14,
   "distance": 100
  }
 ],
 "id": "overlay_6AE09342_797A_1713_41D3_2D641E961946",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -177.08,
   "hfov": 9.22,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -42.13
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_9F261DC6_9065_E1FB_41DC_9913C56A2541); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_96EA04CE_8644_A4F2_416B_3597C1DFEFAA",
   "pitch": -42.13,
   "yaw": -177.08,
   "hfov": 9.22,
   "distance": 100
  }
 ],
 "id": "overlay_9613614D_8644_BDF6_41C0_BBE2771244FF",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_1_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 15
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -19.64,
   "hfov": 10.08,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -4.88
  }
 ],
 "areas": [
  {
   "toolTip": "Loket Administrasi Untuk Proposal Tenaga Pendidik",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -19.64,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_1_0.png",
      "width": 334,
      "class": "ImageResourceLevel",
      "height": 237
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -4.88,
   "hfov": 10.08
  }
 ],
 "id": "overlay_9430F716_8645_A593_41DF_101C0FB34DE4",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 91.55,
   "hfov": 8.07,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -21.42
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F8FE0_795E_2F0E_41C9_927FC25F3E30",
   "pitch": -21.42,
   "yaw": 91.55,
   "hfov": 8.07,
   "distance": 100
  }
 ],
 "id": "overlay_681727A8_796A_7F1E_41C2_BEB45CEFAA0B",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_1_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -65.78,
   "hfov": 5.82,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.74
  }
 ],
 "areas": [
  {
   "click": "this.openLink('files/file_68B59D5E_799B_8B52_41A5_1BD76220D819.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -65.78,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_1_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.74,
   "hfov": 5.82
  }
 ],
 "id": "overlay_68A675EA_796E_1312_41A3_B4ACF60DA207",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -89.47,
   "hfov": 5.79,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -19.73
  }
 ],
 "areas": [
  {
   "click": "this.openLink('files/file_68B62D5F_799B_8B52_41D3_1AB5DB80A5F5.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -89.47,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_2_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -19.73,
   "hfov": 5.79
  }
 ],
 "id": "overlay_68CE7222_796E_1113_41C3_DD63083DDABD",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -112.17,
   "hfov": 5.85,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.04
  }
 ],
 "areas": [
  {
   "click": "this.openLink('files/file_68B7FD5F_799B_8B52_41CF_FCA2B8CC0651.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -112.17,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_3_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.04,
   "hfov": 5.85
  }
 ],
 "id": "overlay_6B4A4D7D_796E_33F6_41D7_F12FEBCA2C46",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_4_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -149.08,
   "hfov": 3.36,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.33
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -149.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_4_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.33,
   "hfov": 3.36
  }
 ],
 "id": "overlay_6BC6EB56_796B_F732_4183_7A1A9A48BBB5",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_5_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -139.57,
   "hfov": 3.22,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -11.04
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_74647F32_798A_88D3_41B8_340BE1EA3095, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68BA0D5F_799B_8B52_41D4_37D218D628E6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -139.57,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_5_0.png",
      "width": 108,
      "class": "ImageResourceLevel",
      "height": 109
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -11.04,
   "hfov": 3.22
  }
 ],
 "id": "overlay_6A041E4C_796A_3116_41C8_9F834E2E19F2",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_6_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -137.43,
   "hfov": 3.11,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.94
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_77272795_798A_87D1_41DC_5158A2CBB751, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A11D68_799B_8B7E_41C8_8B1131697682, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -137.43,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_6_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.94,
   "hfov": 3.11
  }
 ],
 "id": "overlay_68B27D64_796A_1316_41C8_E346A4AD51F0",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_7_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 159.85,
   "hfov": 3.03,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -13.01
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76843F65_798E_8771_41BB_82610C86C03A, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A3FD68_799B_8B7E_41C2_259FAA6BAC64, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 159.85,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_7_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -13.01,
   "hfov": 3.03
  }
 ],
 "id": "overlay_6BF1CD88_796A_131E_41AC_5E6FF5DFE5A9",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_8_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -155,
   "hfov": 3.34,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -6.19
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76355946_798B_88B2_41DD_AFBF91D1320D, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A4BD69_799B_8B71_41B3_7C449F5669A6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -155,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_8_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.19,
   "hfov": 3.34
  }
 ],
 "id": "overlay_68B8F513_796A_1331_41D0_9D2EB2ED8709",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_9_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.29,
   "hfov": 3.35,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -4.59
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A58D6B_799B_8B72_419E_B70A85939243, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.29,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_9_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -4.59,
   "hfov": 3.35
  }
 ],
 "id": "overlay_6B1264FC_796A_72F6_41CC_5783E166F811",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_10_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.4,
   "hfov": 3.35,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 3.15
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_763FC8FB_798A_8951_41DA_C940055C8CA1, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A65D6C_799B_8B77_41D5_E5F02E01DCDF, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.4,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_10_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 3.15,
   "hfov": 3.35
  }
 ],
 "id": "overlay_6BC4A1DA_796A_1332_41B3_A7D8690C8AD3",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_11_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.18,
   "hfov": 3.28,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 12.27
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.18,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_11_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 12.27,
   "hfov": 3.28
  }
 ],
 "id": "overlay_6A7F8FB9_796A_2F7E_41D3_42123AC4714D",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_12_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -175.86,
   "hfov": 3.36,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 2.16
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_766E42E3_798D_9971_41D2_BFAC812D47E6, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A73D6E_799B_8B72_41CE_4FA01B8845E6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -175.86,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_12_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 2.16,
   "hfov": 3.36
  }
 ],
 "id": "overlay_6A178AD7_796A_3131_41C7_FB76A3DDFED2",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_13_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -172.51,
   "hfov": 3.34,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -6.63
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A80D6E_799B_8B72_41B8_29D9B1ED38A5, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -172.51,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_13_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.63,
   "hfov": 3.34
  }
 ],
 "id": "overlay_6B275282_7969_F112_41C1_930CCA9CE5E4",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_14_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -149.08,
   "hfov": 3.36,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.33
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_762D2A32_798B_88D3_41D5_560043672137, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A85D6F_799B_8B71_41DD_893C604BF300, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -149.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_14_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.33,
   "hfov": 3.36
  }
 ],
 "id": "overlay_6AB40376_7966_37F2_41BB_91B69025F530",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_15_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 175.13,
   "hfov": 3.02,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -13.89
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'paddingLeft':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A91D71_799B_8B6E_41CC_A309AC36F7EF, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 175.13,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_15_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -13.89,
   "hfov": 3.02
  }
 ],
 "id": "overlay_6D509E9D_7966_1131_41C6_4DC442A2A994",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_16_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -130.64,
   "hfov": 2.72,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -1.42
  }
 ],
 "areas": [
  {
   "toolTip": "Ruangan Bagian Umum dan Keuangan",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -130.64,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_16_0.png",
      "width": 89,
      "class": "ImageResourceLevel",
      "height": 85
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.42,
   "hfov": 2.72
  }
 ],
 "id": "overlay_88370818_8647_6B9E_41C5_6707AC2697D3",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_17_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -73.87,
   "hfov": 3.44,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -1.06
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_9FA97F0E_9065_E288_41C7_7654C8161C1D); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -73.87,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_17_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.06,
   "hfov": 3.44
  }
 ],
 "id": "overlay_88E9FD3A_8644_E592_41C5_94A6DAE5EEAB",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "horizontalAlign": "center",
 "scrollBarOpacity": 0.5,
 "id": "Container_995D095F_88CD_80C1_417B_8E79784ADDC5",
 "backgroundOpacity": 0,
 "width": 110,
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "overflow": "visible",
 "minHeight": 1,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "scrollBarWidth": 10,
 "height": 110,
 "minWidth": 1,
 "layout": "horizontal",
 "class": "Container",
 "paddingTop": 0,
 "paddingBottom": 0,
 "gap": 10,
 "borderSize": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "button menu sup"
 },
 "shadow": false,
 "paddingLeft": 0
},
{
 "horizontalAlign": "center",
 "scrollBarOpacity": 0.5,
 "id": "Container_995D295F_88CD_80C1_41D5_A962D030C944",
 "backgroundOpacity": 0,
 "children": [
  "this.IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
  "this.IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
  "this.IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48",
  "this.IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
  "this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA"
 ],
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "width": "91.304%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "overflow": "scroll",
 "minHeight": 1,
 "propagateClick": true,
 "paddingRight": 0,
 "bottom": "0%",
 "height": "85.959%",
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "vertical",
 "scrollBarWidth": 10,
 "class": "Container",
 "paddingTop": 0,
 "paddingBottom": 0,
 "gap": 3,
 "borderSize": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "-button set"
 },
 "shadow": false,
 "paddingLeft": 0
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_1_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_6B5BA805_797E_3116_41D9_336B1C51E842",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 1800
  }
 ],
 "id": "AnimatedImageResource_95B43A32_85C2_FB38_41D3_17D705E462BC",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 1800
  }
 ],
 "id": "AnimatedImageResource_95B44A32_85C2_FB38_41CA_DB14B6C92A82",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635CCFDA_795E_2F33_41A5_C98D48ADF341",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635CFFDA_795E_2F30_41DA_FB816E8C6E40",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F7FDE_795E_2F33_41D6_06554C7A1867",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F1FDE_795E_2F33_41DA_78B8C5DC5152",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635DAFD9_795E_2F3E_41D6_CA74B5B0B269",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635C5FDA_795E_2F33_41D7_4B6062A03CFE",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F7FDC_795E_2F36_41B6_4A40B48B0C41",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635C8FDD_795E_2F36_41B7_98CF95CFDBC5",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_1_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_6B5B0806_797E_3113_41CD_D9A516E15044",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_689AAD3B_799B_88D2_41C7_E62A0C715A11",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_96EA44CE_8644_A4F2_41CF_9897DDF02702",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635CAFDD_795E_2F36_41D2_BEB0E88516D2",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F5FDD_795E_2F36_41D9_85312EC9FD0C",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F3FDE_795E_2F33_41D7_5E8DBEFB51E5",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635FEFDE_795E_2F33_41B7_DDF2FBD1D1FD",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635C7FDA_795E_2F33_41A2_19F200E5D231",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635C1FDA_795E_2F33_41DC_CFBE2751C14C",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_689B0D3C_799B_88D7_41DC_BB30D4A29647",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635CBFDC_795E_2F36_41CC_CDE612ED63E9",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_96EA04CE_8644_A4F2_416B_3597C1DFEFAA",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F8FE0_795E_2F0E_41C9_927FC25F3E30",
 "rowCount": 6,
 "class": "AnimatedImageResource"
}],
 "backgroundPreloadEnabled": true,
 "class": "Player",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "height": "100%",
 "contentOpaque": false,
 "scripts": {
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "getKey": function(key){  return window[key]; },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "existsKey": function(key){  return key in window; },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "unregisterKey": function(key){  delete window[key]; },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "registerKey": function(key, value){  window[key] = value; },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); }
 },
 "buttonToggleFullscreen": "this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA",
 "scrollBarColor": "#000000",
 "data": {
  "name": "Player460"
 },
 "mouseWheelEnabled": true,
 "shadow": false,
 "downloadEnabled": false,
 "defaultVRPointer": "laser",
 "paddingLeft": 0
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
