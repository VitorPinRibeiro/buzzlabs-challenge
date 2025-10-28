goog.provide('buzzlabs_challenge.frontend');
var module$node_modules$react_dom$client=shadow.js.require("module$node_modules$react_dom$client", {});
if((typeof buzzlabs_challenge !== 'undefined') && (typeof buzzlabs_challenge.frontend !== 'undefined') && (typeof buzzlabs_challenge.frontend.counters !== 'undefined')){
} else {
buzzlabs_challenge.frontend.counters = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["a",(0),"b",(0)], null));
}
if((typeof buzzlabs_challenge !== 'undefined') && (typeof buzzlabs_challenge.frontend !== 'undefined') && (typeof buzzlabs_challenge.frontend.selected_counter !== 'undefined')){
} else {
buzzlabs_challenge.frontend.selected_counter = reagent.core.atom.cljs$core$IFn$_invoke$arity$1("a");
}
buzzlabs_challenge.frontend.fetch_count_for = (function buzzlabs_challenge$frontend$fetch_count_for(counter_key){
var c__11806__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__11807__auto__ = (function (){var switch__11646__auto__ = (function (state_13034){
var state_val_13035 = (state_13034[(1)]);
if((state_val_13035 === (1))){
var inst_13018 = ["http://localhost:3000/api/counter?counter=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(counter_key)].join('');
var inst_13019 = [new cljs.core.Keyword(null,"headers","headers",-835030129)];
var inst_13020 = ["Content-Type","Access-Control-Allow-Origin"];
var inst_13021 = ["application/json","http://localhost:3000"];
var inst_13022 = cljs.core.PersistentHashMap.fromArrays(inst_13020,inst_13021);
var inst_13023 = [inst_13022];
var inst_13024 = cljs.core.PersistentHashMap.fromArrays(inst_13019,inst_13023);
var inst_13025 = cljs_http.client.get.cljs$core$IFn$_invoke$arity$variadic(inst_13018,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([inst_13024], 0));
var state_13034__$1 = state_13034;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13034__$1,(2),inst_13025);
} else {
if((state_val_13035 === (2))){
var inst_13027 = (state_13034[(2)]);
var inst_13028 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_13029 = [new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"count","count",2139924085)];
var inst_13030 = (new cljs.core.PersistentVector(null,2,(5),inst_13028,inst_13029,null));
var inst_13031 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(inst_13027,inst_13030,(0));
var inst_13032 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(buzzlabs_challenge.frontend.counters,cljs.core.assoc,counter_key,inst_13031);
var state_13034__$1 = state_13034;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13034__$1,inst_13032);
} else {
return null;
}
}
});
return (function() {
var buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto__ = null;
var buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto____0 = (function (){
var statearr_13036 = [null,null,null,null,null,null,null];
(statearr_13036[(0)] = buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto__);

(statearr_13036[(1)] = (1));

return statearr_13036;
});
var buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto____1 = (function (state_13034){
while(true){
var ret_value__11648__auto__ = (function (){try{while(true){
var result__11649__auto__ = switch__11646__auto__(state_13034);
if(cljs.core.keyword_identical_QMARK_(result__11649__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11649__auto__;
}
break;
}
}catch (e13037){var ex__11650__auto__ = e13037;
var statearr_13038_13102 = state_13034;
(statearr_13038_13102[(2)] = ex__11650__auto__);


if(cljs.core.seq((state_13034[(4)]))){
var statearr_13039_13103 = state_13034;
(statearr_13039_13103[(1)] = cljs.core.first((state_13034[(4)])));

} else {
throw ex__11650__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11648__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13104 = state_13034;
state_13034 = G__13104;
continue;
} else {
return ret_value__11648__auto__;
}
break;
}
});
buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto__ = function(state_13034){
switch(arguments.length){
case 0:
return buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto____0.call(this);
case 1:
return buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto____1.call(this,state_13034);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto__.cljs$core$IFn$_invoke$arity$0 = buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto____0;
buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto__.cljs$core$IFn$_invoke$arity$1 = buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto____1;
return buzzlabs_challenge$frontend$fetch_count_for_$_state_machine__11647__auto__;
})()
})();
var state__11808__auto__ = (function (){var statearr_13040 = f__11807__auto__();
(statearr_13040[(6)] = c__11806__auto__);

return statearr_13040;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__11808__auto__);
}));

return c__11806__auto__;
});
buzzlabs_challenge.frontend.increment = (function buzzlabs_challenge$frontend$increment(){
var c__11806__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__11807__auto__ = (function (){var switch__11646__auto__ = (function (state_13066){
var state_val_13067 = (state_13066[(1)]);
if((state_val_13067 === (1))){
var inst_13041 = cljs.core.deref(buzzlabs_challenge.frontend.selected_counter);
var inst_13042 = ["http://localhost:3000/api/increment?counter=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_13041)].join('');
var inst_13043 = [new cljs.core.Keyword(null,"headers","headers",-835030129),new cljs.core.Keyword(null,"json-params","json-params",-1112693596)];
var inst_13044 = ["Content-Type","Access-Control-Allow-Origin"];
var inst_13045 = ["application/json","http://localhost:3000"];
var inst_13046 = cljs.core.PersistentHashMap.fromArrays(inst_13044,inst_13045);
var inst_13047 = [new cljs.core.Keyword(null,"counter","counter",804008177)];
var inst_13048 = cljs.core.deref(buzzlabs_challenge.frontend.selected_counter);
var inst_13049 = [inst_13048];
var inst_13050 = cljs.core.PersistentHashMap.fromArrays(inst_13047,inst_13049);
var inst_13051 = [inst_13046,inst_13050];
var inst_13052 = cljs.core.PersistentHashMap.fromArrays(inst_13043,inst_13051);
var inst_13053 = cljs_http.client.post.cljs$core$IFn$_invoke$arity$variadic(inst_13042,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([inst_13052], 0));
var state_13066__$1 = state_13066;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13066__$1,(2),inst_13053);
} else {
if((state_val_13067 === (2))){
var inst_13055 = (state_13066[(2)]);
var inst_13056 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_13057 = [new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"count","count",2139924085)];
var inst_13058 = (new cljs.core.PersistentVector(null,2,(5),inst_13056,inst_13057,null));
var inst_13059 = cljs.core.deref(buzzlabs_challenge.frontend.counters);
var inst_13060 = cljs.core.deref(buzzlabs_challenge.frontend.selected_counter);
var inst_13061 = cljs.core.get.cljs$core$IFn$_invoke$arity$3(inst_13059,inst_13060,(0));
var inst_13062 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(inst_13055,inst_13058,inst_13061);
var inst_13063 = cljs.core.deref(buzzlabs_challenge.frontend.selected_counter);
var inst_13064 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(buzzlabs_challenge.frontend.counters,cljs.core.assoc,inst_13063,inst_13062);
var state_13066__$1 = state_13066;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13066__$1,inst_13064);
} else {
return null;
}
}
});
return (function() {
var buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto__ = null;
var buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto____0 = (function (){
var statearr_13068 = [null,null,null,null,null,null,null];
(statearr_13068[(0)] = buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto__);

(statearr_13068[(1)] = (1));

return statearr_13068;
});
var buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto____1 = (function (state_13066){
while(true){
var ret_value__11648__auto__ = (function (){try{while(true){
var result__11649__auto__ = switch__11646__auto__(state_13066);
if(cljs.core.keyword_identical_QMARK_(result__11649__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11649__auto__;
}
break;
}
}catch (e13069){var ex__11650__auto__ = e13069;
var statearr_13070_13105 = state_13066;
(statearr_13070_13105[(2)] = ex__11650__auto__);


if(cljs.core.seq((state_13066[(4)]))){
var statearr_13071_13106 = state_13066;
(statearr_13071_13106[(1)] = cljs.core.first((state_13066[(4)])));

} else {
throw ex__11650__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11648__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13107 = state_13066;
state_13066 = G__13107;
continue;
} else {
return ret_value__11648__auto__;
}
break;
}
});
buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto__ = function(state_13066){
switch(arguments.length){
case 0:
return buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto____0.call(this);
case 1:
return buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto____1.call(this,state_13066);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto__.cljs$core$IFn$_invoke$arity$0 = buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto____0;
buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto__.cljs$core$IFn$_invoke$arity$1 = buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto____1;
return buzzlabs_challenge$frontend$increment_$_state_machine__11647__auto__;
})()
})();
var state__11808__auto__ = (function (){var statearr_13072 = f__11807__auto__();
(statearr_13072[(6)] = c__11806__auto__);

return statearr_13072;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__11808__auto__);
}));

return c__11806__auto__;
});
buzzlabs_challenge.frontend.reset_counter = (function buzzlabs_challenge$frontend$reset_counter(){
var c__11806__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__11807__auto__ = (function (){var switch__11646__auto__ = (function (state_13092){
var state_val_13093 = (state_13092[(1)]);
if((state_val_13093 === (1))){
var inst_13073 = cljs.core.deref(buzzlabs_challenge.frontend.selected_counter);
var inst_13074 = ["http://localhost:3000/api/reset?counter=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(inst_13073)].join('');
var inst_13075 = [new cljs.core.Keyword(null,"headers","headers",-835030129),new cljs.core.Keyword(null,"json-params","json-params",-1112693596)];
var inst_13076 = ["Content-Type","Access-Control-Allow-Origin"];
var inst_13077 = ["application/json","http://localhost:3000"];
var inst_13078 = cljs.core.PersistentHashMap.fromArrays(inst_13076,inst_13077);
var inst_13079 = cljs.core.PersistentHashMap.EMPTY;
var inst_13080 = [inst_13078,inst_13079];
var inst_13081 = cljs.core.PersistentHashMap.fromArrays(inst_13075,inst_13080);
var inst_13082 = cljs_http.client.post.cljs$core$IFn$_invoke$arity$variadic(inst_13074,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([inst_13081], 0));
var state_13092__$1 = state_13092;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_13092__$1,(2),inst_13082);
} else {
if((state_val_13093 === (2))){
var inst_13084 = (state_13092[(2)]);
var inst_13085 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_13086 = [new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"count","count",2139924085)];
var inst_13087 = (new cljs.core.PersistentVector(null,2,(5),inst_13085,inst_13086,null));
var inst_13088 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(inst_13084,inst_13087,(0));
var inst_13089 = cljs.core.deref(buzzlabs_challenge.frontend.selected_counter);
var inst_13090 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(buzzlabs_challenge.frontend.counters,cljs.core.assoc,inst_13089,inst_13088);
var state_13092__$1 = state_13092;
return cljs.core.async.impl.ioc_helpers.return_chan(state_13092__$1,inst_13090);
} else {
return null;
}
}
});
return (function() {
var buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto__ = null;
var buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto____0 = (function (){
var statearr_13094 = [null,null,null,null,null,null,null];
(statearr_13094[(0)] = buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto__);

(statearr_13094[(1)] = (1));

return statearr_13094;
});
var buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto____1 = (function (state_13092){
while(true){
var ret_value__11648__auto__ = (function (){try{while(true){
var result__11649__auto__ = switch__11646__auto__(state_13092);
if(cljs.core.keyword_identical_QMARK_(result__11649__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__11649__auto__;
}
break;
}
}catch (e13095){var ex__11650__auto__ = e13095;
var statearr_13096_13108 = state_13092;
(statearr_13096_13108[(2)] = ex__11650__auto__);


if(cljs.core.seq((state_13092[(4)]))){
var statearr_13097_13109 = state_13092;
(statearr_13097_13109[(1)] = cljs.core.first((state_13092[(4)])));

} else {
throw ex__11650__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__11648__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13110 = state_13092;
state_13092 = G__13110;
continue;
} else {
return ret_value__11648__auto__;
}
break;
}
});
buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto__ = function(state_13092){
switch(arguments.length){
case 0:
return buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto____0.call(this);
case 1:
return buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto____1.call(this,state_13092);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto__.cljs$core$IFn$_invoke$arity$0 = buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto____0;
buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto__.cljs$core$IFn$_invoke$arity$1 = buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto____1;
return buzzlabs_challenge$frontend$reset_counter_$_state_machine__11647__auto__;
})()
})();
var state__11808__auto__ = (function (){var statearr_13098 = f__11807__auto__();
(statearr_13098[(6)] = c__11806__auto__);

return statearr_13098;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__11808__auto__);
}));

return c__11806__auto__;
});
buzzlabs_challenge.frontend.toggle_switch = (function buzzlabs_challenge$frontend$toggle_switch(){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"text-align","text-align",1786091845),"center",new cljs.core.Keyword(null,"margin","margin",-995903681),"1em 0"], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display","display",242065432),"inline-flex",new cljs.core.Keyword(null,"align-items","align-items",-267946462),"center",new cljs.core.Keyword(null,"gap","gap",80255254),"10px",new cljs.core.Keyword(null,"font-family","font-family",-667419874),"sans-serif"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Counter A"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label.switch","label.switch",-1704148526),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"checked","checked",-50955819),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(buzzlabs_challenge.frontend.selected_counter),"b"),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__13099_SHARP_){
return cljs.core.reset_BANG_(buzzlabs_challenge.frontend.selected_counter,(cljs.core.truth_(p1__13099_SHARP_.target.checked)?"b":"a"));
})], null)], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.slider","span.slider",-2086261021)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"Counter B"], null)], null)], null);
});
buzzlabs_challenge.frontend.app = (function buzzlabs_challenge$frontend$app(){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"text-align","text-align",1786091845),"center",new cljs.core.Keyword(null,"margin","margin",-995903681),"20px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),"Counter A: ",(function (){var fexpr__13100 = cljs.core.deref(buzzlabs_challenge.frontend.counters);
return (fexpr__13100.cljs$core$IFn$_invoke$arity$1 ? fexpr__13100.cljs$core$IFn$_invoke$arity$1("a") : fexpr__13100.call(null,"a"));
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),"Counter B: ",(function (){var fexpr__13101 = cljs.core.deref(buzzlabs_challenge.frontend.counters);
return (fexpr__13101.cljs$core$IFn$_invoke$arity$1 ? fexpr__13101.cljs$core$IFn$_invoke$arity$1("b") : fexpr__13101.call(null,"b"));
})()], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [buzzlabs_challenge.frontend.toggle_switch], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"15px"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),buzzlabs_challenge.frontend.increment], null),"Increment"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),buzzlabs_challenge.frontend.reset_counter], null),"Reset"], null)], null)], null);
});
buzzlabs_challenge.frontend.mount_root = (function buzzlabs_challenge$frontend$mount_root(){
var container = document.getElementById("app");
var root = module$node_modules$react_dom$client.createRoot(container);
return root.render(reagent.core.as_element.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){
return buzzlabs_challenge.frontend.app;
})], null)));
});
buzzlabs_challenge.frontend.init = (function buzzlabs_challenge$frontend$init(){
buzzlabs_challenge.frontend.fetch_count_for("a");

buzzlabs_challenge.frontend.fetch_count_for("b");

return buzzlabs_challenge.frontend.mount_root();
});

//# sourceMappingURL=buzzlabs_challenge.frontend.js.map
