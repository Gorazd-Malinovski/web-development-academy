import { Directive, ElementRef, Input, OnChanges, Renderer2 } from "@angular/core";

@Directive({
    selector:"[completed]",
})
export class CompletedDirective implements OnChanges {

    element:ElementRef;

    renderer:Renderer2;

    constructor(element:ElementRef,renderer:Renderer2)
    {
        this.element=element;
        this.renderer=renderer;
    }

    @Input()
    completed=false;

    ngOnChanges()
    {
        if(this.completed) this.renderer.addClass(this.element.nativeElement,"completed");
    }
}