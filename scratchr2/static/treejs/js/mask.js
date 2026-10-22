"use strict";

App.Mask = App.RaphaelView.extend({
    initialize: function() {
        this.render();
    },

    render: function() {
        // Draw box that blocks mouse events
        var that = this;
        this.sprite = App.paper.rect(0,0,App.wrapper.absWidth,App.wrapper.absHeight);
        this.sprite.attr({
            fill:'#ffffff',
            'fill-opacity':0,
            'stroke-opacity':0
        });
    },

    on: function() {
        this.sprite.toFront();
    },

    off: function() {
        this.sprite.toBack();
    }
});