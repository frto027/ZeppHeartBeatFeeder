import { BloodOxygen, HeartRate } from "@zos/sensor";

class HeartBeatReporter{
    working = false
    hr = new HeartRate()
    hrCallback = ()=>this.onHrChange()
    
    bo = new BloodOxygen()
    boCallback = ()=>this.onBoChange()
    
    constructor(){
    }

    start(){
        if(this.working)
            return
        
        this.working = true
        this.hr.onCurrentChange(this.hrCallback)

        this.bo.onChange(this.boCallback)
        this.bo.stop()
        this.bo.start()
        console.log("report start")
    }

    stop(){
        if(!this.working)
            return
        this.working = false

        this.bo.stop()
        this.bo.offChange(this.boCallback)

        this.hr.offCurrentChange(this.hrCallback)
        console.log("report stop")
    }

    onHrChange(){
        let hrValue = this.hr.getCurrent()
        this.sendMessage("hr", hrValue)
    }
 
    onBoChange(){
        let boCurrent = this.bo.getCurrent()
        if(boCurrent.retCode == 2){
            let boValue = boCurrent.value
            this.sendMessage("spo2", boValue)
            this.bo.stop()
            this.bo.offChange(this.boCallback)
            if(this.working){
                this.bo.onBoChange(this.boCallback)
                this.bo.start()
            }
        }
    }

    sendMessage(sensor, value){
        let str = JSON.stringify({[sensor]: value})
        console.log(str)
    }
}
export let reporter = new HeartBeatReporter();