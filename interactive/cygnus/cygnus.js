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
	        "maxpan": 62.910416374596934,
	        "maxtilt": 9.936211972522067,
	        "minpan": 0,
	        "mintilt": -8.333800644889944
	    },
	"id": "cygnus",
	"image":{"baseindex":1,"bitmap":[{"height":43564,"src":"cygnus_tiles/cygnus_t_1_%000y_%000x.jpg","tilesize":681,"width":150006},{"height":21782,"src":"cygnus_tiles/cygnus_t_2_%000y_%000x.jpg","tilesize":681,"width":75003},{"height":10891,"src":"cygnus_tiles/cygnus_t_3_%000y_%000x.jpg","tilesize":681,"width":37502},{"height":5446,"src":"cygnus_tiles/cygnus_t_4_%000y_%000x.jpg","tilesize":681,"width":18751},{"height":2723,"src":"cygnus_tiles/cygnus_t_5_%000y_%000x.jpg","tilesize":681,"width":9376},{"height":1362,"src":"cygnus_tiles/cygnus_t_6_%000y_%000x.jpg","tilesize":681,"width":4688},{"height":681,"src":"cygnus_tiles/cygnus_t_7_%000y_%000x.jpg","tilesize":681,"width":2344}],"multilevel":true,"preview":{"src":"cygnus_tiles/cygnus_preview.jpg"},"projection":"planar"},
	"view": {
	        "mode": "fitInWindow"
	    }
},
"version": "4.2"
}
}