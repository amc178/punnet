function calculateStats() {
    var tp = document.getElementById("TruePos");
        var tpn = Number(tp.value);
    var tn = document.getElementById("TrueNeg");
        var tnn = Number(tn.value);
    var fp = document.getElementById("FalsePos");
        var fpn = Number(fp.value);
    var fn = document.getElementById("FalseNeg");
        var fnn = Number(fn.value);
    var testpos = document.getElementById("TestPos");
    var testneg = document.getElementById("TestNeg");
    var disneg = document.getElementById("DisNeg");
    var dispos = document.getElementById("DisPos");
    var poptotal = document.getElementById("PopTotal");
    document.getElementById("SensR").innerText = Math.round((tpn/(tpn+fnn))*100);
    document.getElementById("SpecR").innerText = Math.round((tnn/(tnn+fpn))*100);
    document.getElementById("PPVR").innerText = Math.round((tpn/(tpn+fpn))*100);
    document.getElementById("NPVR").innerText = Math.round((tnn/(tnn+fnn))*100);
    document.getElementById("PosLR").innerText = (Math.round(((tpn/(tpn+fnn))/(1-(tnn/(tnn+fpn))))*100))/100;
    document.getElementById("NegLR").innerText = (Math.round(((1-(tnn/(tnn+fpn)))/(tpn/(tpn+fnn)))*100))/100;
    calcTotal(tp,fp,testpos);
    calcTotal(tn,fn,testneg);
    calcTotal(tp,fn,dispos);
    calcTotal(tn,fp,disneg);
    calcTotal(testpos,testneg,poptotal);
    calcAround(testpos, testneg, poptotal);
    calcAround(testneg,testpos,poptotal);
    calcAround(dispos,disneg,poptotal);
    calcAround(disneg,dispos,poptotal);
    calcAround(fp, tp, testpos);
    calcAround(tp, fp, testpos);
    calcAround(tn, fn, testneg);
    calcAround(fn, tn, testneg);
    calcAround(tp,fn,dispos);
    calcAround(fn,tp,dispos);
    calcAround(fp,tn,disneg);
    calcAround(tn,fp,disneg);
    calcTotal(testpos,testneg,poptotal);
}

function calcAround(a, b, c) { //a+b=c placeholder = a
    if (a.value == "" && b.value != "" && c.value != "") {
        a.value = Number(c.value) - Number(b.value);
    } else {
        return false
    }
}
function calcTotal(a, b, c) { //a+b=c placeholder = c
    if (a.value != "" && b.value != "" && c.value == "") {
        c.value = Number(a.value) + Number(b.value);
    } else {
        return false;
    }
}

function calcPrev() {
    var dp = document.getElementById("PrevDisPos");
    var dn = document.getElementById("PrevDisNeg");
    var dpop = document.getElementById("PrevDisPop");
    var dprev = document.getElementById("PrevDisPrev");
    var wbspectot = document.getElementById("wbSpecTot");
    var wbsenstot = document.getElementById("wbSensTot");

    disablePrevelence(1,"Proportion");

    if(dpop.value !="" && dprev.value !="") {
        dp.value = Math.round(Number(dpop.value) * Number(dprev.value) / 100);
        dn.value = Number(dpop.value) - Number(dp.value);
        wbsenstot.value = Number(dp.value);
        wbspectot.value = Number(dn.value);
    } else if(dpop.value =="") {
        dpop.placeholder = "Now fill in a population";
    } else if(dprev.value =="") {
        dprev.placeholder = "Now fill in a prevelence";
    }
}

function calcProp() {
    var tsp = document.getElementById("PrevTestPos");
    var tsn = document.getElementById("PrevTestNeg");
    var tspop = document.getElementById("PrevTestPop");
    var tsprev = document.getElementById("PrevTestPrev");
    var wbnpvtot = document.getElementById("wbNPVTot");
    var wbppvtot = document.getElementById("wbPPVTot");

    disablePrevelence(1,"Prevelence");

    if(tspop.value !="" && tsprev.value !="") {
        tsp.value = Math.round(Number(tspop.value) * Number(tsprev.value) / 100);
        tsn.value = Number(tspop.value) - Number(tsp.value);
        wbppvtot.value = Number(tsp.value);
        wbnpvtot.value = Number(tsn.value);
    } else if(tspop.value =="") {
        tspop.placeholder = "Now fill in a population";
    } else if(tsprev.value =="") {
        tsprev.placeholder = "Now fill in a proportion";
    }
}

function workBackwards(a) {
    //Sensitivity variables
    var wbsens = document.getElementById("wbSens");
    var swbtp = document.getElementById("SwbTP");
    var swbfn = document.getElementById("SwbFN");
    var wbsenstot = document.getElementById("wbSensTot");
    //Specificity variables
    var wbspec = document.getElementById("wbSpec");
    var swbtn = document.getElementById("SwbTN");
    var swbfp = document.getElementById("SwbFP");
    var wbspectot = document.getElementById("wbSpecTot");
    //PPV variables
    var wbPPV = document.getElementById("wbPPV");
    var pwbtp = document.getElementById("PwbTP");
    var pwbfp = document.getElementById("PwbFP");
    var wbppvtot = document.getElementById("wbPPVTot");
    //NPV variables
    var wbNPV = document.getElementById("wbNPV");
    var pwbtn = document.getElementById("PwbTN");
    var pwbfn = document.getElementById("PwbFN");
    var wbnpvtot = document.getElementById("wbNPVTot");
    //destination variables
    var tp = document.getElementById("TruePos");
    var tn = document.getElementById("TrueNeg");
    var fp = document.getElementById("FalsePos");
    var fn = document.getElementById("FalseNeg");

if(a=="sensitivity") {
    swbtp.value = Math.round(Number(wbsenstot.value) * Number(wbsens.value) / 100);
    swbfn.value = Number(wbsenstot.value) - Number(swbtp.value);
    fillPunnet(swbtp.value, swbfn.value, tp, fn);
} else if(a=="specificity") {
    swbtn.value = Math.round(Number(wbspectot.value) * Number(wbspec.value) / 100);
    swbfp.value = Number(wbspectot.value) - Number(swbtn.value);
    fillPunnet(swbtn.value, swbfp.value, tn, fp);
} else if(a=="ppv") {
    pwbtp.value = Math.round(Number(wbppvtot.value) * Number(wbPPV.value) / 100);
    pwbfp.value = Number(wbppvtot.value) - Number(pwbtp.value);
    fillPunnet(pwbtp.value, pwbfp.value, tp, fp);
} else if(a=="npv") {
    pwbtn.value = Math.round(Number(wbnpvtot.value) * Number(wbNPV.value) / 100);
    pwbfn.value = Number(wbnpvtot.value) - Number(pwbtn.value);
    fillPunnet(pwbtn.value, pwbfn.value, tn, fn);
} else {
    return false;
}

}

function fillPunnet(val1, val2, dest1, dest2) {
    dest1.value = Number(val1);
    dest2.value = Number(val2);
    calculateStats();
}

function disablePrevelence(a, b) {
    if(a==1) {
        var childNodes = document.getElementById(b).getElementsByTagName('*');
            for (var node of childNodes) {
                node.disabled = true;
            }
    } else {
        var childNodes = document.getElementById(b).getElementsByTagName('*');
            for (var node of childNodes) {
                node.disabled = false;
            }
    }
} 

function calculateAcidBase() {
    var pH = document.getElementById("pH");
    var CO2 = Number(document.getElementById("CO2").value);
    var HCO3 = Number(document.getElementById("HCO3").value);
    var comp = document.getElementById("comp");
    var messageout = document.getElementById("message-out");
    var ipH = Math.round(Number(pH.value) * 100);
    var phl = document.getElementById("phLevel");
    var co2l = document.getElementById("CO2Level");
    var hco3l = document.getElementById("HCO3Level");
    var highMessage = "<strong style='color: red;'>High</strong>";
    var lowMessage = "<strong style='color: blue;'>Low</strong>";
    var nadMessage = "<span style='color: black;'>Normal</span>";
    var acidMessage = "<strong style='color: red;'>High</strong>";
    var baseMessage = "<strong style='color: red;'>High</strong>";
    comp.value = "No";

    if(pH.value !="") {
        if(ipH >= 735 && ipH <= 745 && CO2 >= 35 && CO2 <= 45 && HCO3 >=22 && HCO3 <= 26) {  // Normal
            messageout.innerHTML = "Normal";
        } else if(ipH <740 && CO2 > 40) {  //Respiratory Acidosis
            if(HCO3 >= 22 && HCO3 <= 26) {
                messageout.innerHTML = "Uncompensated respiratory acidosis";
            } else if(HCO3 > 26) {
                if(ipH >= 735 && ipH <= 745) {
                    messageout.innerHTML = "Fully compensated respiratory acidosis";
                    comp.value = "Yes";
                } else {
                    messageout.innerHTML = "Partially compensated respiratory acidosis";
                    comp.value = "Yes";
                }
            } else {
                messageout.innerHTML = "Mixed respiratory and metabolic acidosis";
            }
        } else if(ipH < 740 && HCO3 < 24) {  //Metabolic Acidosis
            if(CO2 >= 35 && CO2 <= 45) {
                messageout.innerHTML = "Uncompensated metabolic acidosis. <strong>Check Anion Gap Below</strong>";
            } else if(CO2 < 35) {
                if(ipH >= 735 && ipH <= 745) {
                    messageout.innerHTML = "Fully compensated metabolic acidosis. <strong>Check Anion Gap Below</strong>";
                    comp.value = "Yes";
                } else {
                    messageout.innerHTML = "Partially compensated metabolic acidosis.  <strong>Check Anion Gap Below</strong>";
                    comp.value = "Yes";
                }
            } else {
                messageout.innerHTML = "Mixed respiratory and metabolic acidosis";
            }
        } else if(ipH > 740 && CO2 < 40) {   //Respiratory alkalosis
            if(HCO3 >= 22 && HCO3 <= 26) {
                messageout.innerHTML = "Uncompensated respiratory alkalosis";
            } else if(HCO3 < 22) {
                if(ipH >= 735 && ipH <= 745) {
                    messageout.innerHTML = "Fully compensated respiratory alkalosis";
                    comp.value = "Yes";
                } else {
                    messageout.innerHTML = "Partially compensated respiratory alkalosis";
                    comp.value = "Yes";
                }
            } else {
                messageout.innerHTML = "Mixed respiratory and metabolic alkalosis";
            }
        } else if(ipH > 740 && HCO3 > 24) {  // Metabolic alkalosis
            if(CO2 >= 35 && CO2 <= 45) {
                messageout.innerHTML = "Uncompensated metabolic alkalosis";
            } else if(CO2 > 45) {
                if(ipH >= 735 && ipH <= 745) {
                    messageout.innerHTML = "Fully compensated metabolic alkalosis";
                    comp.value = "Yes";
                } else {
                    messageout.innerHTML = "Partially compensated metabolic alkalosis";
                    comp.value = "Yes";
                }
            } else {
                messageout.innerHTML = "Mixed respiratory and metabolic alkalosis";
            }
        } else if(ipH < 740 && CO2 < 40) {
            messageout.innerHTML = "This is a metabolic acidosis with some degree of respiratory correction. You need to <strong class='hl'> apply the anion gap rules</strong> here"
        } else {
            messageout.innerHTML = "Values don't make sense";
        }
    } else {
        return false;
    }
    // Set the high low values
    if(ipH < 735) {  //pH
        phl.innerHTML = acidMessage;
    } else if(ipH > 745) { 
        phl.innerHTML = baseMessage;
    } else {
        phl.innerHTML = nadMessage;
    }
    if(CO2 > 45) {  //pH
        co2l.innerHTML = highMessage;
    } else if(CO2 < 35) {
        co2l.innerHTML = lowMessage;
    } else {
        co2l.innerHTML = nadMessage;
    }
    if(HCO3 > 26) {  //pH
        hco3l.innerHTML = highMessage;
    } else if(HCO3 < 22) {
        hco3l.innerHTML = lowMessage;
    } else {
        hco3l.innerHTML = nadMessage;
    }

}

function DecToPerc(a) {
    if(a=="0") {
        document.getElementById("decimal").value = Number(document.getElementById("percent").value)/100;
    } else if(a=="1") {
        document.getElementById("percent").value = Number(document.getElementById("decimal").value)*100;
    } else {
        return false;
    }
    
}

function calculateRisk() {
    var notxr = document.getElementById("NoTxR");
    var txr = document.getElementById("TxR");
    var arr = document.getElementById("ARR");
    var rrr = document.getElementById("RRR");
    var nntt = document.getElementById("NNTT");

    if(notxr.value != "" && txr.value != "") {
        arr.value = Math.abs(Number(notxr.value)-Number(txr.value));
        rrr.value = Round2DP((Number(notxr.value)-Number(txr.value))/Number(notxr.value)*100);
        nntt.value = 1 / Number(arr.value);
    } else {
        return false;
    }
} 
function Round2DP(a) {
    var b = Math.round(a * 100)/100;
    return b;
}
function anionGap() {
    var Na = Number(document.getElementById("Na").value);
    var Cl = Number(document.getElementById("Cl").value);
    var HCO3AG = Number(document.getElementById("HCO3-AG").value);
    document.getElementById("AG").value = Na - (Cl + HCO3AG);
}
function anionGap2() {
    var Na = Number(document.getElementById("Na2").value);
    var K = Number(document.getElementById("K2").value);
    var Cl = Number(document.getElementById("Cl2").value);
    var HCO3AG = Number(document.getElementById("HCO3-AG2").value);
    document.getElementById("AG2").value = Math.round((Na + K) - (Cl + HCO3AG));
}

function kPAtommHg(a) {
    var kPa = document.getElementById("kPa");
    var nkPa = Number(kPa.value);
    var mmHg = document.getElementById("mmHg");
    var nmmHg = Number(mmHg.value);
    
    if(a=="0") {
        kPa.value = (Math.round(nmmHg * 1.333))/10;
        return kPa;
    } else if(a=="1") {
        mmHg.value = Math.round(nkPa / 0.1333);
        return mmHg;
    } else {
        return false;
    }
    
}
function WRResult(a) {
    document.getElementById("result").innerHTML = a;
}
function weberRinne() {
    var weber = document.getElementById("weber").value;
    var RRinne = document.getElementById("RRinne").value;
    var LRinne = document.getElementById("LRinne").value;

    if(weber=="webright") {
        if(RRinne=="RRAir") {
            if(LRinne=="LRAir") {
                WRResult("The Weber test lateralises to the <b>right</b> and the right Rinne test shows air conduction better than bone (normal) with normal left sided Rinne, this suggests <b>left sided sensorineural hearing loss</b>.")
            } else {
                WRResult("The Weber test lateralises to the <b>right</b> and the right Rinne test shows air conduction better than bone (normal) with an <b>abnormal left sided Rinne</b>, this suggests <b>left sided sensorineural hearing loss AND left sided conductive hearing loss</b>.")
            }
        } else if(RRinne=="RRBone") {
            if(LRinne=="LRAir") {
                WRResult("The Weber test lateralises to the <b>right</b> and the right Rinne test shows bone conduction better than air <b>(abnormal)</b> with normal left sided Rinne, this suggests <b>right sided conductive hearing loss</b>.")
            } else {
                WRResult("The Weber test lateralises to the <b>right</b> and the right Rinne test shows bone conduction better than air <b>(abnormal)</b> with an <b>abnormal left sided Rinne</b>, this suggests <b>bilateral conductive hearing loss with either worse loss in the right ear, or left sided sensorineural hearing loss</b>.")
            }
        }
    } else if(weber=="webleft") {
        if(LRinne=="LRAir") {
            if(RRinne=="RRAir") {
                WRResult("The Weber test lateralises to the <b>left</b> and the left Rinne test shows air conduction better than bone (normal) with normal right sided Rinne, this suggests <b>right sided sensorineural hearing loss</b>.")
            } else {
                WRResult("The Weber test lateralises to the <b>left</b> and the left Rinne test shows air conduction better than bone (normal) with an <b>abnormal right sided Rinne</b>, this suggests <b>right sided sensorineural hearing loss AND right sided conductive hearing loss</b>.")
            }
        } else if(LRinne=="LRBone") {
            if(RRinne=="RRAir") {
                WRResult("The Weber test lateralises to the <b>left</b> and the left Rinne test shows bone conduction better than air <b>(abnormal)</b> with normal right sided Rinne, this suggests <b>left sided conductive hearing loss</b>.")
            } else {
                WRResult("The Weber test lateralises to the <b>left</b> and the left Rinne test shows bone conduction better than air <b>(abnormal)</b> with an <b>abnormal right sided Rinne</b>, this suggests <b>bilateral conductive hearing loss with either worse loss in the left ear, or right sided sensorineural hearing loss</b>.")
            }
        }
    } else if(weber=="webcentre") {
        if(RRinne=="RRAir") {
            if(LRinne=="LRAir") {
                WRResult("The Weber test does not lateralise to either side, and both Rinne tests are <b>normal</b>. This means hearing is normal, or both ears suffer from equal sensorineural hearing loss.")
            } else {
                WRResult("The Weber test does not lateralise to either side, and the left Rinne test is <b>abnormal</b>. This means <b>the right ear is suffering from sensorineural hearing loss, and the left from conductive hearing loss</b>.")
            }
        } else if(RRinne=="RRBone") {
            if(LRinne=="LRAir") {
                WRResult("The Weber test does not lateralise to either side, and the right Rinne test is <b>abnormal</b>. This means <b>the right ear is suffering from conductive hearing loss, and the left from sensorineural hearing loss</b>.")
            } else {
                WRResult("The Weber test does not lateralise to either side, and the both Rinne tests are <b>abnormal</b>. This means <b>both ears are suffering from conductive hearing loss</b>.")
            }
        }
    }
}
function RiskCalc() {
    var PopDis = document.getElementById("PopDis");
    var PopCure = document.getElementById("PopCure");
    var PopTot = document.getElementById("PopTot");

    calcTotal(PopDis,PopCure,PopTot);
    calcAround(PopDis,PopCure,PopTot);
    calcAround(PopCure,PopDis,PopTot);
}
function RiskCalcSum() {
    var PopDis = document.getElementById("PopDis");
    var PopCure = document.getElementById("PopCure");
    var PopTot = document.getElementById("PopTot");
    document.getElementById("result").value = (PopDis.value/PopTot.value);
    PopDis.value = "";
    PopCure.value = "";
    PopTot.value = "";
}
function fillRisk(a) {
    var risk = document.getElementById("result").value;
    var noTx = document.getElementById("NoTxR");
    var yesTx = document.getElementById("TxR");
    if(a=="0") {
        noTx.value = risk;
    } else if(a=="1") {
        yesTx.value = risk;
    } else {
        return false;
    }
    calculateRisk();
}
function BSASelect(a,b) {
    var thing = document.getElementById(a);
    var age = document.getElementById('PrklndAge').value;
    if (BSA[a].selected == false) {
        thing.setAttribute('class','colour-sel');
        BSA[a].selected = true;
        if (b == "A") {
            BSA[a].value = Age[age].A;
        } else if (b == "B") {
            BSA[a].value = Age[age].B;
        } else if (b == "C") {
            BSA[a].value = Age[age].C;
        } else {
            BSA[a].value = b;
        }
        TotalBSA = TotalBSA + BSA[a].value;
    } else {
        thing.setAttribute('class','colour');
        BSA[a].selected = false;
        TotalBSA = TotalBSA - BSA[a].value;
        BSA[a].value = 0;
    }
    document.getElementById('PrklndBSA').value = TotalBSA;
}
function Parkland() {
    var wt = document.getElementById('PrklndWt').value;
    var BSA = document.getElementById('PrklndBSA').value;
    var totalFluid = wt * BSA * 4;
    document.getElementById('prklndTotal').innerHTML = totalFluid + " mL";
    document.getElementById('prklnd8').innerHTML = totalFluid/2 + " mL";
    document.getElementById('prklnd8ph').innerHTML = totalFluid/16 + " mL/hr";
    document.getElementById('prklnd16').innerHTML = totalFluid/2 + " mL";
    document.getElementById('prklnd16ph').innerHTML = totalFluid/32 + " mL/hr";
}
function maintCalc() {
    var wt = document.getElementById('PrklndWt').value;
    document.getElementById('bolus').innerHTML = 10*wt + ' mL';
    if (wt <= 10) {
        document.getElementById('421hr').innerHTML = wt*4 + 'mL/hr';
        document.getElementById('421day').innerHTML = wt*4*24 + ' mL/day';
    } else if (wt <= 20) {
        wt = wt - 10;
        document.getElementById('421hr').innerHTML = wt*2+40 + 'mL/hr';
        document.getElementById('421day').innerHTML = (wt*2+40)*24 + ' mL/day';
    } else {
        wt = wt - 20;
        document.getElementById('421hr').innerHTML = wt+60 + 'mL/hr';
        document.getElementById('421day').innerHTML = (wt+60)*24 + ' mL/day';
    }
    wt = wt +20;

    document.getElementById('fluidday').innerHTML = 25*wt + ' mL/day';
    document.getElementById('idealFluidDay').innerHTML = 0.7*25*wt + ' mL/day';
    document.getElementById('electrolytes').innerHTML = wt + ' mmol/day';
    document.getElementById('dext').innerHTML = '50-100 g/day';
    document.getElementById('fluidhr').innerHTML = Round2DP(25*wt/24) + ' mL/hr';
    document.getElementById('idealFluidHr').innerHTML = Round2DP(25*wt/24*0.7) + ' mL/hr';
}
function flag(a) {
    var flagable = document.getElementById(a);
    flagable.classList.add('flag');
    setTimeout(function() {flagable.classList.remove('flag');}, 1000);
}
function SpiroDemo() {
    var SpD = document.getElementById('SpiroDemo').value;
    if (SpD == 'Boy') {
        const primary = document.querySelectorAll('.sprB');
        primary.forEach(cell => {
            cell.style.backgroundColor = '#b7ffa5';
        });
        const secondary = document.querySelectorAll('.sprG');
        secondary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
        const tertiary = document.querySelectorAll('.sprA');
        tertiary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
    } else if (SpD == 'Girl') {
        const primary = document.querySelectorAll('.sprG');
        primary.forEach(cell => {
            cell.style.backgroundColor = '#b7ffa5';
        });
        const secondary = document.querySelectorAll('.sprB');
        secondary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
        const tertiary = document.querySelectorAll('.sprA');
        tertiary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
    } else if (SpD == 'Adult') {
        const primary = document.querySelectorAll('.sprA');
        primary.forEach(cell => {
            cell.style.backgroundColor = '#b7ffa5';
        });
        const secondary = document.querySelectorAll('.sprG');
        secondary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
        const tertiary = document.querySelectorAll('.sprB');
        tertiary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
    } else {
        const primary = document.querySelectorAll('.sprB');
        primary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
        const secondary = document.querySelectorAll('.sprG');
        secondary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
        const tertiary = document.querySelectorAll('.sprA');
        tertiary.forEach(cell => {
            cell.style.backgroundColor = '#fff';
        });
    }
}
function SpiroCalc() {
    var SpD = document.getElementById('SpiroDemo').value;
    var SpFVC = document.getElementById('FVC').value;
    var SpRto = document.getElementById('FEVRatio').value;
    var Result = document.getElementById('SpiroResult');

    if (SpFVC != "" && SpRto != "") {
        if (SpRto >= SpiroRef[SpD].Ratio) {
            if (SpFVC >= SpiroRef[SpD].FVC) {
                Result.innerHTML = SpiroOutput.Normal;
            } else {
                Result.innerHTML = SpiroOutput.Restrictive;
            }
        } else if (SpFVC >= SpiroRef[SpD].FVC) {
            Result.innerHTML = SpiroOutput.Obstructive;
        } else {
            Result.innerHTML = SpiroOutput.Mixed;
        }
    } else {
        return false;
    }

}
function RatioCalc() {
    var a = document.getElementById('FVCL').value;
    var b = document.getElementById('FEVL').value;
    var c = document.getElementById('FEVRResult');
    var d = document.getElementById('FEVRatio');

    if (a != "" && b != "") {
        c.value = Round2DP(b/a*100);
        d.value = Round2DP(b/a*100);
    } else {
        return false;
    }
}
function PredCalc() {
    var a = document.getElementById('SpAct').value;
    var b = document.getElementById('SpPred').value;
    var c = document.getElementById('SpPerPred');

    if (a != "" && b != "") {
        c.value = Round2DP(a/b*100);
    } else {
        return false;
    }
}
