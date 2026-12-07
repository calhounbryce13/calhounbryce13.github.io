'use strict';

//^ RESPONSIBILITIES:
//^ dynamic rendering and DOM manipulation
//^ data exchange between the user's screen & the system
//^ directly interacting with DOM/UI
//! NO direct access to local storage
//! NO direct communication with web services

const get_elements_by_class_name = function(className){
    return document.getElementsByClassName(className);
}

const classList_remove = function(element, className){
    element.classList.remove(className);
}

const classList_add = function(element, className){
    element.classList.add(className);
}

export { get_elements_by_class_name, classList_remove, classList_add };