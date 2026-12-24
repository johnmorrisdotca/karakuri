import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

@Component({
  selector: "app-board",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class BoardComponent implements OnDestroy {
  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;
  private board?: ReturnType<typeof mountKarakuri>;
  constructor() {
    afterNextRender(() => {
      this.board = mountKarakuri(this.box.nativeElement, { game: "tube-sort", level: 1 });
    });
  }
  ngOnDestroy() {
    this.board?.destroy();
  }
}
