import { pauseDropWristScreenOff, pausePalmScreenOff, resetDropWristScreenOff, resetPalmScreenOff, setPageBrightTime } from "@zos/display"
import hmUI from "@zos/ui"
import { reporter } from "../utils/sensor-reporter"
import { FETCH_RESULT_TEXT } from "zosLoader:./index.[pf].layout.js";


Page({
    build(){

        let text = ""

        if(setPageBrightTime({
            brightTime: 2147483000
        }) != 0){
            text += "can't set bright time\n"
        }
        text += "measureing..."

        hmUI.createWidget(hmUI.widget.TEXT, {
            ...FETCH_RESULT_TEXT,
            text: text
        })
        reporter.start()
        pausePalmScreenOff()
        pauseDropWristScreenOff()
    },

    onDestroy(){
        resetPalmScreenOff()
        resetDropWristScreenOff()
        reporter.stop()
    }
})