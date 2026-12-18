import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temp',
  standalone: true
})
export class TemperaturePipe implements PipeTransform {

  transform(value: number, inputType: 'cel' | 'fah', outputType?: 'cel' | 'fah'): string {

    let outputTemp: number, outputSymbol: string;
    if (inputType == 'cel' && outputType == 'fah') {
      outputTemp = (value * 9)/5 + 32;
      outputSymbol = '°F';
    } else if (inputType == 'fah' && outputType == 'cel') {
      outputTemp = ((value - 32) * 5)/9;
      outputSymbol = '°C'
    } else {
      outputTemp = value;
      outputSymbol = inputType == 'cel' ? '°C' : '°F';
    }
    return `${outputTemp} ${outputSymbol}`;
  }

}
