import { Component, signal } from '@angular/core';
import { Card } from '../../components/card/card';
import {
  AsyncPipe,
  I18nPluralPipe,
  I18nSelectPipe,
  JsonPipe,
  KeyValuePipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'John Doe',
  gender: 'male',
  age: 39,
  address: '123 Main St, Anytown, USA',
};

const client2 = {
  name: 'Melissa',
  gender: 'female',
  age: 33,
  address: '123 Main St, Anytown, USA',
};

@Component({
  selector: 'app-uncommon-page',
  imports: [
    Card,
    I18nSelectPipe,
    I18nPluralPipe,
    SlicePipe,
    JsonPipe,
    UpperCasePipe,
    KeyValuePipe,
    TitleCasePipe,
    AsyncPipe,
  ],
  templateUrl: './uncommon-page.html',
})
export default class UncommonPage {
  //i18n Select
  client = signal(client1);

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla',
  };

  changeClient() {
    this.client.set(this.client() === client1 ? client2 : client1);
  }

  //i18n Plural
  clientsMap = signal({
    '=0': 'no tenemos ningún cliente esperando',
    '=1': 'tenemos un cliente esperando',
    '=2': 'tenemos 2 clientes esperando',
    other: 'tenemos # clientes esperando',
  });
  clients = signal(['Maria', 'Pedro', 'Fernando', 'Melissa', 'Natalia', 'Andrea', 'Juan']);

  deleteClient() {
    this.clients.update((prev) => prev.slice(1));
  }

  //KeyValue Pipe
  user = signal({
    name: 'John Doe',
    age: 39,
    address: '123 Main St, Anytown, USA',
  });

  //AsyncPipe
  promise: Promise<string> = new Promise((resolve) => {
    setTimeout(() => {
      resolve('Promise resolved!');
    }, 3500);
  });

  myObservableTimer = interval(2000).pipe(
    map((value) => value + 1),
    tap((value) => console.log('Timer value:', value))
  );
}
