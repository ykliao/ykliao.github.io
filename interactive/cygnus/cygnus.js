PanoramaStudioViewerParams = {
"panoramaStudioViewer": {
"key": "",
"control": {
        "mousemode": "drag",
        "touchmode": "drag"
    },
"data": {
        "id": "globalData",
        "messageBoxStyle": "min-width: 25%; text-shadow: none; line-height: 100%; color:#ffffff; font-family: Arial,Helvetica,Sans-Serif; font-size: 15px; font-weight: 100; text-align:left; box-shadow: 4px 4px 1px 0px rgba(0,0,0,0.33);background: rgba(0,0,0,0.66);"
    },
"include": [
        {
            "src": "cygnus_controls.js"
        }
    ],
"node": {
	"autoplay": {
	        "pan": 0.08,
	        "reference": "screen",
	        "restart": 5,
	        "returnToLevel": true,
	        "status": "off",
	        "tilt": 0,
	        "zoom": 1
	    },
	"camera": {
	        "maxpan": 62.43095471751016,
	        "maxtilt": 10.440908453666047,
	        "minpan": 0,
	        "mintilt": -7.955278284031966
	    },
	"id": "cygnus",
	"image":{"baseindex":1,"bitmap":[{"height":43865,"src":"cygnus_tiles/cygnus_t_1_%000y_%000x.jpg","tilesize":686,"width":148863},{"height":21933,"src":"cygnus_tiles/cygnus_t_2_%000y_%000x.jpg","tilesize":686,"width":74432},{"height":10967,"src":"cygnus_tiles/cygnus_t_3_%000y_%000x.jpg","tilesize":686,"width":37216},{"height":5484,"src":"cygnus_tiles/cygnus_t_4_%000y_%000x.jpg","tilesize":686,"width":18608},{"height":2742,"src":"cygnus_tiles/cygnus_t_5_%000y_%000x.jpg","tilesize":686,"width":9304},{"height":1371,"src":"cygnus_tiles/cygnus_t_6_%000y_%000x.jpg","tilesize":686,"width":4652},{"height":686,"src":"cygnus_tiles/cygnus_t_7_%000y_%000x.jpg","tilesize":686,"width":2326}],"multilevel":true,"preview":{"src":"cygnus_tiles/cygnus_preview.jpg"},"projection":"planar"},
	"view": {
	        "mode": "fitInWindow"
	    }
},
"version": "4.2"
}
}