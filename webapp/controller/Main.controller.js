sap.ui.define(["sap/ui/core/mvc/Controller","sap/ui/model/json/JSONModel"],function(Controller,JSONModel){"use strict";
  function state(ok,msg){return{state:ok?"None":"Error",msg:ok?"":msg};}
  return Controller.extend("com.sap.val.controller.Main",{
    onInit:function(){this._reset();},
    _reset:function(){
      this.getView().setModel(new JSONModel({
        name:"",email:"",age:"",password:"",password2:"",
        nameState:"None",nameMsg:"",emailState:"None",emailMsg:"",
        ageState:"None",ageMsg:"",pwdState:"None",pwdMsg:"",
        pwd2State:"None",pwd2Msg:"",showResult:false,resultText:"",resultType:"Success"
      }),"form");
    },
    _fm:function(){return this.getView().getModel("form");},
    onNameChange:function(e){var v=e.getParameter("value");var r=state(v.trim().length>=2,"Min 2 characters");this._fm().setProperty("/nameState",r.state);this._fm().setProperty("/nameMsg",r.msg);},
    onEmailChange:function(e){var v=e.getParameter("value");var ok=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);var r=state(ok,"Enter valid email");this._fm().setProperty("/emailState",r.state);this._fm().setProperty("/emailMsg",r.msg);},
    onAgeChange:function(e){var v=parseInt(e.getParameter("value"));var ok=!isNaN(v)&&v>=18&&v<=120;var r=state(ok,"Age must be 18-120");this._fm().setProperty("/ageState",r.state);this._fm().setProperty("/ageMsg",r.msg);},
    onPwdChange:function(e){var v=e.getParameter("value");var ok=v.length>=8;var r=state(ok,"Minimum 8 characters");this._fm().setProperty("/pwdState",r.state);this._fm().setProperty("/pwdMsg",r.msg);},
    onPwd2Change:function(e){var v=e.getParameter("value");var pwd=this._fm().getProperty("/password");var r=state(v===pwd,"Passwords do not match");this._fm().setProperty("/pwd2State",r.state);this._fm().setProperty("/pwd2Msg",r.msg);},
    onRegister:function(){
      var d=this._fm().getData();
      var errs=[];
      if(d.name.trim().length<2) errs.push("Name too short");
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errs.push("Invalid email");
      var age=parseInt(d.age);
      if(isNaN(age)||age<18||age>120) errs.push("Invalid age");
      if(d.password.length<8) errs.push("Password too short");
      if(d.password!==d.password2) errs.push("Passwords don't match");
      if(errs.length){
        this._fm().setProperty("/showResult",true);
        this._fm().setProperty("/resultText",errs.join(". "));
        this._fm().setProperty("/resultType","Error");
      } else {
        this._fm().setProperty("/showResult",true);
        this._fm().setProperty("/resultText","Registration successful! Welcome, "+d.name);
        this._fm().setProperty("/resultType","Success");
      }
    },
    onResetForm:function(){this._reset();},
    onCloseStrip:function(){this._fm().setProperty("/showResult",false);}
  });
});