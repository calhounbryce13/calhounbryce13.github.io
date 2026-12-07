'use strict';

//^ RESPONSIBILITIES:
//^ data exchange between rendering and communication
//^ directly interacting with local storage
//! NO direct access to the DOM/UI
//! NO direct communication with web services

import * as UI from './interface.js';
import * as Comms from './communication.js';

let selectedIndex = undefined;

document.addEventListener("DOMContentLoaded", () => {
    section_expansion_functionality();
});

const section_expansion_functionality = function(){
    const sectionButtons = Array.from(UI.get_elements_by_class_name("section-container"));
    sectionButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            if(!(selectedIndex == index)){
                if(selectedIndex != undefined){
                    const prev = Array.from(UI.get_elements_by_class_name("section-container"))[selectedIndex];
                    UI.classList_remove(prev, "section-expanded");
                }
                selectedIndex = index;
                UI.classList_add(button, "section-expanded");
                return;
            }
            return;
        });
    });
}