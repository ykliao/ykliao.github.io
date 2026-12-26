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
	        "maxpan": 57.58586849852793,
	        "maxtilt": 29.770783681480452,
	        "minpan": 0,
	        "mintilt": -0.6497967194728759
	    },
	"id": "cygnus",
	"image":{"baseindex":1,"bitmap":[{"height":72536,"src":"cygnus_tiles/cygnus_t_1_%000y_%000x.jpg","tilesize":567,"width":137310},{"height":36268,"src":"cygnus_tiles/cygnus_t_2_%000y_%000x.jpg","tilesize":567,"width":68655},{"height":18134,"src":"cygnus_tiles/cygnus_t_3_%000y_%000x.jpg","tilesize":567,"width":34328},{"height":9067,"src":"cygnus_tiles/cygnus_t_4_%000y_%000x.jpg","tilesize":567,"width":17164},{"height":4534,"src":"cygnus_tiles/cygnus_t_5_%000y_%000x.jpg","tilesize":567,"width":8582},{"height":2267,"src":"cygnus_tiles/cygnus_t_6_%000y_%000x.jpg","tilesize":567,"width":4291},{"height":1134,"src":"cygnus_tiles/cygnus_t_7_%000y_%000x.jpg","tilesize":567,"width":2146},{"height":567,"src":"cygnus_tiles/cygnus_t_8_%000y_%000x.jpg","tilesize":567,"width":1073}],"multilevel":true,"preview":{"src":"cygnus_tiles/cygnus_preview.jpg"},"projection":"planar"},
	"view": {
	        "mode": "fitInWindow"
	    }
},
"version": "4.2"
}
}