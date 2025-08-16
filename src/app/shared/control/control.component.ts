import {
  Component,
  ElementRef,
  HostBinding,
  Input,
  ViewEncapsulation,
  inject,
  input,
  ContentChild,
  AfterContentInit, afterRender, afterNextRender
} from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control',
    '(click)': 'onClick()'
  }
})
export class ControlComponent implements AfterContentInit {
  // @HostBinding('class') className = 'control'; -- don't use, mostly for backwards compatibility
  // @HostListener('click') onClick() {
  //    console.log('Clicked');
  // }
  @Input({required: true}) label!: string;
  // label = input.required<string>();
  private el = inject(ElementRef);
  @ContentChild('input') private control?: ElementRef<HTMLInputElement | HTMLTextAreaElement>;
  // private control = contentChild<ElementRef<HTMLInputElement | HTMLTextAreElement>>('input');

  constructor(){
    afterRender(() => {
      console.log('after render');
    });

    afterNextRender(() => {
      console.log('after next render');
    });
  }

  ngAfterContentInit() {

  }

  onClick() {
    console.log('Clicked');
    console.log(this.el);
    console.log(this.control);
  }
}
