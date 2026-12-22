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
	        "maxpan": 60.828543389878035,
	        "maxtilt": 8.106687228375154,
	        "minpan": 0,
	        "mintilt": -9.772185616150292
	    },
	"id": "cygnus",
	"image":{"baseindex":1,"bitmap":[{"height":42631,"src":"cygnus_tiles/cygnus_t_1_%000y_%000x.jpg","tilesize":667,"width":145042},{"height":21316,"src":"cygnus_tiles/cygnus_t_2_%000y_%000x.jpg","tilesize":667,"width":72521},{"height":10658,"src":"cygnus_tiles/cygnus_t_3_%000y_%000x.jpg","tilesize":667,"width":36261},{"height":5329,"src":"cygnus_tiles/cygnus_t_4_%000y_%000x.jpg","tilesize":667,"width":18131},{"height":2665,"src":"cygnus_tiles/cygnus_t_5_%000y_%000x.jpg","tilesize":667,"width":9066},{"height":1333,"src":"cygnus_tiles/cygnus_t_6_%000y_%000x.jpg","tilesize":667,"width":4533},{"height":667,"src":"cygnus_tiles/cygnus_t_7_%000y_%000x.jpg","tilesize":667,"width":2267}],"multilevel":true,"preview":{"src":"cygnus_tiles/cygnus_preview.jpg"},"projection":"planar"},
	"view": {
	        "mode": "fitInWindow"
	    }
},
"version": "4.2"
}
}