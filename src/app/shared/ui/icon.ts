import { Component, input } from "@angular/core";
import { IonIcon } from "@ionic/angular/standalone";
import { addIcons } from "ionicons";
import {
  gridOutline,
  restaurantOutline,
  receiptOutline,
  personOutline,
  logOutOutline,
  searchOutline,
  addOutline,
  removeOutline,
  arrowBackOutline,
  chevronForwardOutline,
  peopleOutline,
  checkmarkCircleOutline,
  moonOutline,
  sunnyOutline,
  optionsOutline,
  printOutline,
  closeOutline,
  layersOutline,
  leafOutline,
} from "ionicons/icons";
addIcons({
  gridOutline,
  restaurantOutline,
  receiptOutline,
  personOutline,
  logOutOutline,
  searchOutline,
  addOutline,
  removeOutline,
  arrowBackOutline,
  chevronForwardOutline,
  peopleOutline,
  checkmarkCircleOutline,
  moonOutline,
  sunnyOutline,
  optionsOutline,
  printOutline,
  closeOutline,
  layersOutline,
  leafOutline,
});
@Component({
  selector: "rb-icon",
  imports: [IonIcon],
  template: '<ion-icon [name]="name()" aria-hidden="true" />',
  styles:
    ":host {display:inline-flex;align-items:center} ion-icon {font-size:1.35rem}",
})
export class Icon {
  readonly name = input.required<string>();
}
