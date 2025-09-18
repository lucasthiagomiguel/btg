import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss']
})
export class QuizComponent implements OnInit {

  question = [
    { question: '1- Qual o resultado da soma 2 + 2?', options: ['2','3','4','5'], corret: '4' },
    { question: '2- Qual o resultado da soma 1 + 2?', options: ['2','3','4','5'], corret: '3' }
  ];

  anserwesRequire = false;

  currentStep = 0;
  userForm: FormGroup;
  anserwes: string[] = [];

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      anserwes: ['', Validators.required]
    });
  }

  ngOnInit() {}

  next() {
    if (this.userForm.valid) {
      this.anserwes[this.currentStep] = this.userForm.value.anserwes;
      this.currentStep++;
      this.anserwesRequire = false;
      this.showValidateField(false);

      if (this.currentStep < this.question.length) {
        this.userForm.setValue({ anserwes: this.anserwes[this.currentStep] || '' });
      } else {
        this.userForm.reset();
      }
    }else{
      this.showValidateField(true);
    }
  }

  back() {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.userForm.setValue({ anserwes: this.anserwes[this.currentStep] || '' });
      this.showValidateField(false);
    }
  }

  showValidateField(status:boolean){
    this.anserwesRequire = status;
  }


  calculateScore(): number {
    let correct = 0;
    this.anserwes.forEach((answer, index) => {
      if (answer === this.question[index].corret) {
        correct++;
      }
    });
    return Math.round((correct / this.question.length) * 100);
  }

  restart() {
    this.anserwes = [];
    this.currentStep = 0;
    this.userForm.reset();
    this.showValidateField(false);

  }
}

