#include <Arduino.h>
#include "Ultrasonic.h"

const int sensorPin = 7 ;

Ultrasonic ultrasonic(sensorPin);

void setup() {
  Serial.begin(9600);
}

void loop() {
  // Read analogue signal from the sensor
  long RangeInCentimeters;

  // Send distance over serial
  //Serial.print("Distance: ");
  RangeInCentimeters = ultrasonic.MeasureInCentimeters();
  Serial.println(RangeInCentimeters);
  //Serial.println("cm");

  delay(60);
}