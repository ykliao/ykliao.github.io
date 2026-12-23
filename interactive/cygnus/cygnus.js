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
	        "maxpan": 60.80330856582083,
	        "maxtilt": 8.97728865834851,
	        "minpan": 0,
	        "mintilt": -9.002523482405723
	    },
	"id": "cygnus",
	"image":{"baseindex":1,"bitmap":[{"height":42872,"src":"cygnus_tiles/cygnus_t_1_%000y_%000x.jpg","tilesize":670,"width":144982},{"height":21436,"src":"cygnus_tiles/cygnus_t_2_%000y_%000x.jpg","tilesize":670,"width":72491},{"height":10718,"src":"cygnus_tiles/cygnus_t_3_%000y_%000x.jpg","tilesize":670,"width":36246},{"height":5359,"src":"cygnus_tiles/cygnus_t_4_%000y_%000x.jpg","tilesize":670,"width":18123},{"height":2680,"src":"cygnus_tiles/cygnus_t_5_%000y_%000x.jpg","tilesize":670,"width":9062},{"height":1340,"src":"cygnus_tiles/cygnus_t_6_%000y_%000x.jpg","tilesize":670,"width":4531},{"height":670,"src":"cygnus_tiles/cygnus_t_7_%000y_%000x.jpg","tilesize":670,"width":2266}],"multilevel":true,"preview":{"src":"cygnus_tiles/cygnus_preview.jpg"},"projection":"planar"},
	"view": {
	        "mode": "fitInWindow"
	    }
},
"version": "4.2"
}
}