var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "ENTRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.5377699734118035,
          "pitch": 0.8940215434375105,
          "rotation": 0,
          "target": "1-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living",
      "name": "LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 1.2860799553383977,
          "pitch": 0.46849795489920787,
          "rotation": 0,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-wash-area",
      "name": "WASH AREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9811855834673707
      },
      "linkHotspots": [
        {
          "yaw": 1.3048086802278345,
          "pitch": 0.4986901138094577,
          "rotation": 0,
          "target": "1-living"
        },
        {
          "yaw": -1.3949360430486344,
          "pitch": 0.6225715595333732,
          "rotation": 1.5707963267948966,
          "target": "3-dining"
        },
        {
          "yaw": 3.00202224587591,
          "pitch": 0.3851591637373879,
          "rotation": 0,
          "target": "5-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining",
      "name": "DINING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.3179027061293578,
        "pitch": -0.008041001775007217,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.6096948424190067,
          "pitch": 0.48335257448437474,
          "rotation": 0,
          "target": "2-wash-area"
        },
        {
          "yaw": 1.3995420266391676,
          "pitch": 0.4145374202291148,
          "rotation": 1.5707963267948966,
          "target": "6-bedroom-1"
        },
        {
          "yaw": 1.9764539940771098,
          "pitch": 0.6123560433485782,
          "rotation": 0.7853981633974483,
          "target": "1-living"
        },
        {
          "yaw": -2.1229589047385407,
          "pitch": 0.3163244709148465,
          "rotation": 0,
          "target": "5-passage"
        },
        {
          "yaw": -2.3346537603450344,
          "pitch": 0.41330370310050313,
          "rotation": 4.71238898038469,
          "target": "8-bedroom-2"
        },
        {
          "yaw": -1.893921431197633,
          "pitch": 0.3809763699383204,
          "rotation": 1.5707963267948966,
          "target": "10-bedroom-3"
        },
        {
          "yaw": -0.8682941178744503,
          "pitch": 0.3356091486146173,
          "rotation": 4.71238898038469,
          "target": "4-study-area"
        },
        {
          "yaw": -0.5283756378846398,
          "pitch": 0.1996342131301354,
          "rotation": 1.5707963267948966,
          "target": "12-kitchen-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-study-area",
      "name": "STUDY AREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -1.5641838685893674,
          "pitch": 0.7225874721527159,
          "rotation": 4.71238898038469,
          "target": "3-dining"
        },
        {
          "yaw": -1.0687991244613748,
          "pitch": 0.309402215830449,
          "rotation": 1.5707963267948966,
          "target": "5-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-passage",
      "name": "PASSAGE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9688830746415528
      },
      "linkHotspots": [
        {
          "yaw": 0.3572345291878314,
          "pitch": 0.7776283241226345,
          "rotation": 1.5707963267948966,
          "target": "10-bedroom-3"
        },
        {
          "yaw": -0.6642480878465271,
          "pitch": 0.7190406181795765,
          "rotation": 5.497787143782138,
          "target": "8-bedroom-2"
        },
        {
          "yaw": 2.691107927985944,
          "pitch": 0.36830610475496783,
          "rotation": 0,
          "target": "3-dining"
        },
        {
          "yaw": -2.5873167998078994,
          "pitch": 0.3439529772889429,
          "rotation": 1.5707963267948966,
          "target": "1-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-bedroom-1",
      "name": "BEDROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.7340295991567949,
          "pitch": 0.4858964514086672,
          "rotation": 2.356194490192345,
          "target": "7-bedroom-11"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-bedroom-11",
      "name": "BEDROOM 1.1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.6784321393793586,
          "pitch": 0.36193795915560933,
          "rotation": 1.5707963267948966,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-bedroom-2",
      "name": "BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.5891981346532589,
          "pitch": 0.4354475630472159,
          "rotation": 10.210176124166829,
          "target": "9-bedroom-21"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-bedroom-21",
      "name": "BEDROOM 2.1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.6995974168701089,
          "pitch": 0.4314845300207857,
          "rotation": 4.71238898038469,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-bedroom-3",
      "name": "BEDROOM 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.659299291462407,
          "pitch": 0.44969365906536574,
          "rotation": 2.356194490192345,
          "target": "11-bedroom-31"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-bedroom-31",
      "name": "BEDROOM 3.1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.37833638478397447,
          "pitch": 0.2793319694167291,
          "rotation": 0.7853981633974483,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-kitchen-1",
      "name": "KITCHEN 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.2036510471061206,
          "pitch": 0.4515394410009286,
          "rotation": 0,
          "target": "13-kitchen-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-kitchen-2",
      "name": "KITCHEN 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.5210205051944676,
          "pitch": 0.3082984925151244,
          "rotation": 1.5707963267948966,
          "target": "3-dining"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "SIDHEEQ INTERIOR GF 123",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
