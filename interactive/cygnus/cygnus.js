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
	        "maxpan": 65.55664610207515,
	        "maxtilt": 7.300196298373539,
	        "minpan": 0,
	        "mintilt": -15.288137969713963
	    },
	"id": "cygnus",
	"image":{"baseindex":1,"bitmap":[{"height":50916,"src":"cygnus_tiles/cygnus_t_1_%000y_%000x.jpg","tilesize":796,"width":147770},{"height":25458,"src":"cygnus_tiles/cygnus_t_2_%000y_%000x.jpg","tilesize":796,"width":73885},{"height":12729,"src":"cygnus_tiles/cygnus_t_3_%000y_%000x.jpg","tilesize":796,"width":36943},{"height":6365,"src":"cygnus_tiles/cygnus_t_4_%000y_%000x.jpg","tilesize":796,"width":18472},{"height":3183,"src":"cygnus_tiles/cygnus_t_5_%000y_%000x.jpg","tilesize":796,"width":9236},{"height":1592,"src":"cygnus_tiles/cygnus_t_6_%000y_%000x.jpg","tilesize":796,"width":4618},{"height":796,"src":"cygnus_tiles/cygnus_t_7_%000y_%000x.jpg","tilesize":796,"width":2309}],"multilevel":true,"preview":{"src":"cygnus_tiles/cygnus_preview.jpg"},"projection":"planar"},
	"view": {
	        "mode": "fitInWindow"
	    }
},
"version": "4.2"
}
}