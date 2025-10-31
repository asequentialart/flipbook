class Anim{
    offscr_canvas;
    offscr_cntx;
    w_canvas;
    w_cntx;
    frames;
    frametime=100;
    currentframe=0;
    isplaying=false;
    lastFrameTime;
    
    
    async startanim(){
        fetch('animdata.json')
        .then(response => {
            if (!response.ok){
                throw new Error('something is wrong');
            }
            return response.json();
        })
        .then(data=> {
            let first_image=data.flipbook[1][0];
            let frameslist=data.flipbook[1];
            this.offscr_canvas=document.createElement("canvas");
            this.offscr_cntx=this.offscr_canvas.getContext("2d");
            this.w_canvas=document.createElement("canvas");
            this.w_cntx=this.w_canvas.getContext("2d");
            document.getElementById("animcontainer").appendChild(this.w_canvas);
            this.frames = this.preload(frameslist);
            console.log(this.frames[0].width);
            this.w_canvas.width = this.frames[0].width;
            this.w_canvas.height = this.frames[0].height;
            this.offscr_canvas.width = this.frames[0].width;
            this.offscr_canvas.height = this.frames[0].height;
            this.isplaying=true;
            this.lastFrameTime = performance.now();
            requestAnimationFrame(this.render.bind(this));
        })
        .catch(error => {
        console.error('Error fetching or parsing JSON:', error);
      });
    }
    preload(framelist){
        console.log(framelist);
        const preloaded=framelist.map(name=>{
            const img = new Image(320,320);
            img.src = `/frames/${name}.png`;
            return img;
        });
        return preloaded;
    }
    render(timestamp){
        if (!this.isplaying) return;
        const elapsed=timestamp- this.lastFrameTime;
        if (elapsed>= this.frametime){
            
            this.currentframe=(this.currentframe+1)% Object.keys(this.frames).length;
            this.lastFrameTime=timestamp;
        }
        const img=this.frames[this.currentframe];
        const { offscr_cntx, w_cntx, offscr_canvas } = this;
        offscr_cntx.clearRect(0,0,offscr_canvas.width,offscr_canvas.height);
        offscr_cntx.drawImage(img,0,0);

        w_cntx.clearRect(0,0, this.w_canvas.width, this.w_canvas.height);
        w_cntx.drawImage(offscr_canvas, 0, 0);

        if (this.currentframe+1===Object.keys(this.frames).length){
            this.stop();
            setTimeout(()=>{this.play();},3000);
        }else{
            requestAnimationFrame(this.render.bind(this));
        }
        

    }
    stop(){
        console.log("stop?");
        this.isplaying=false;
    }
    play(){
        console.log("resrtyart");
    
        if (!this.isplaying) {
            this.isplaying=true;
            this.lastFrameTime = performance.now();
            this.currentframe=0;
            requestAnimationFrame(this.render.bind(this));
        }
    }

}
