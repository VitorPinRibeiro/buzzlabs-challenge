goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5755__auto__ = [];
var len__5749__auto___22693 = arguments.length;
var i__5750__auto___22694 = (0);
while(true){
if((i__5750__auto___22694 < len__5749__auto___22693)){
args__5755__auto__.push((arguments[i__5750__auto___22694]));

var G__22695 = (i__5750__auto___22694 + (1));
i__5750__auto___22694 = G__22695;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((1) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5756__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq22170){
var G__22174 = cljs.core.first(seq22170);
var seq22170__$1 = cljs.core.next(seq22170);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__22174,seq22170__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__22193 = cljs.core.seq(sources);
var chunk__22194 = null;
var count__22195 = (0);
var i__22196 = (0);
while(true){
if((i__22196 < count__22195)){
var map__22208 = chunk__22194.cljs$core$IIndexed$_nth$arity$2(null,i__22196);
var map__22208__$1 = cljs.core.__destructure_map(map__22208);
var src = map__22208__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22208__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22208__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22208__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22208__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e22209){var e_22696 = e22209;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_22696);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_22696.message)].join('')));
}

var G__22697 = seq__22193;
var G__22698 = chunk__22194;
var G__22699 = count__22195;
var G__22700 = (i__22196 + (1));
seq__22193 = G__22697;
chunk__22194 = G__22698;
count__22195 = G__22699;
i__22196 = G__22700;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__22193);
if(temp__5823__auto__){
var seq__22193__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22193__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__22193__$1);
var G__22701 = cljs.core.chunk_rest(seq__22193__$1);
var G__22702 = c__5548__auto__;
var G__22703 = cljs.core.count(c__5548__auto__);
var G__22704 = (0);
seq__22193 = G__22701;
chunk__22194 = G__22702;
count__22195 = G__22703;
i__22196 = G__22704;
continue;
} else {
var map__22211 = cljs.core.first(seq__22193__$1);
var map__22211__$1 = cljs.core.__destructure_map(map__22211);
var src = map__22211__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22211__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22211__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22211__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22211__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e22212){var e_22705 = e22212;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_22705);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_22705.message)].join('')));
}

var G__22706 = cljs.core.next(seq__22193__$1);
var G__22707 = null;
var G__22708 = (0);
var G__22709 = (0);
seq__22193 = G__22706;
chunk__22194 = G__22707;
count__22195 = G__22708;
i__22196 = G__22709;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__22213 = cljs.core.seq(js_requires);
var chunk__22214 = null;
var count__22215 = (0);
var i__22216 = (0);
while(true){
if((i__22216 < count__22215)){
var js_ns = chunk__22214.cljs$core$IIndexed$_nth$arity$2(null,i__22216);
var require_str_22710 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_22710);


var G__22711 = seq__22213;
var G__22712 = chunk__22214;
var G__22713 = count__22215;
var G__22714 = (i__22216 + (1));
seq__22213 = G__22711;
chunk__22214 = G__22712;
count__22215 = G__22713;
i__22216 = G__22714;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__22213);
if(temp__5823__auto__){
var seq__22213__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22213__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__22213__$1);
var G__22715 = cljs.core.chunk_rest(seq__22213__$1);
var G__22716 = c__5548__auto__;
var G__22717 = cljs.core.count(c__5548__auto__);
var G__22718 = (0);
seq__22213 = G__22715;
chunk__22214 = G__22716;
count__22215 = G__22717;
i__22216 = G__22718;
continue;
} else {
var js_ns = cljs.core.first(seq__22213__$1);
var require_str_22719 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_22719);


var G__22720 = cljs.core.next(seq__22213__$1);
var G__22721 = null;
var G__22722 = (0);
var G__22723 = (0);
seq__22213 = G__22720;
chunk__22214 = G__22721;
count__22215 = G__22722;
i__22216 = G__22723;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__22226){
var map__22227 = p__22226;
var map__22227__$1 = cljs.core.__destructure_map(map__22227);
var msg = map__22227__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22227__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22227__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5503__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22232(s__22233){
return (new cljs.core.LazySeq(null,(function (){
var s__22233__$1 = s__22233;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__22233__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var map__22240 = cljs.core.first(xs__6383__auto__);
var map__22240__$1 = cljs.core.__destructure_map(map__22240);
var src = map__22240__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22240__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22240__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5499__auto__ = ((function (s__22233__$1,map__22240,map__22240__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__22227,map__22227__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22232_$_iter__22234(s__22235){
return (new cljs.core.LazySeq(null,((function (s__22233__$1,map__22240,map__22240__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__22227,map__22227__$1,msg,info,reload_info){
return (function (){
var s__22235__$1 = s__22235;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__22235__$1);
if(temp__5823__auto____$1){
var s__22235__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__22235__$2)){
var c__5501__auto__ = cljs.core.chunk_first(s__22235__$2);
var size__5502__auto__ = cljs.core.count(c__5501__auto__);
var b__22237 = cljs.core.chunk_buffer(size__5502__auto__);
if((function (){var i__22236 = (0);
while(true){
if((i__22236 < size__5502__auto__)){
var warning = cljs.core._nth(c__5501__auto__,i__22236);
cljs.core.chunk_append(b__22237,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__22724 = (i__22236 + (1));
i__22236 = G__22724;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__22237),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22232_$_iter__22234(cljs.core.chunk_rest(s__22235__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__22237),null);
}
} else {
var warning = cljs.core.first(s__22235__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22232_$_iter__22234(cljs.core.rest(s__22235__$2)));
}
} else {
return null;
}
break;
}
});})(s__22233__$1,map__22240,map__22240__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__22227,map__22227__$1,msg,info,reload_info))
,null,null));
});})(s__22233__$1,map__22240,map__22240__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__22227,map__22227__$1,msg,info,reload_info))
;
var fs__5500__auto__ = cljs.core.seq(iterys__5499__auto__(warnings));
if(fs__5500__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5500__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__22232(cljs.core.rest(s__22233__$1)));
} else {
var G__22725 = cljs.core.rest(s__22233__$1);
s__22233__$1 = G__22725;
continue;
}
} else {
var G__22726 = cljs.core.rest(s__22233__$1);
s__22233__$1 = G__22726;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5503__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__22247_22727 = cljs.core.seq(warnings);
var chunk__22248_22728 = null;
var count__22249_22729 = (0);
var i__22250_22730 = (0);
while(true){
if((i__22250_22730 < count__22249_22729)){
var map__22257_22731 = chunk__22248_22728.cljs$core$IIndexed$_nth$arity$2(null,i__22250_22730);
var map__22257_22732__$1 = cljs.core.__destructure_map(map__22257_22731);
var w_22733 = map__22257_22732__$1;
var msg_22734__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22257_22732__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_22735 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22257_22732__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_22736 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22257_22732__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_22737 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22257_22732__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_22737)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_22735),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_22736),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_22734__$1)].join(''));


var G__22738 = seq__22247_22727;
var G__22739 = chunk__22248_22728;
var G__22740 = count__22249_22729;
var G__22741 = (i__22250_22730 + (1));
seq__22247_22727 = G__22738;
chunk__22248_22728 = G__22739;
count__22249_22729 = G__22740;
i__22250_22730 = G__22741;
continue;
} else {
var temp__5823__auto___22742 = cljs.core.seq(seq__22247_22727);
if(temp__5823__auto___22742){
var seq__22247_22743__$1 = temp__5823__auto___22742;
if(cljs.core.chunked_seq_QMARK_(seq__22247_22743__$1)){
var c__5548__auto___22744 = cljs.core.chunk_first(seq__22247_22743__$1);
var G__22745 = cljs.core.chunk_rest(seq__22247_22743__$1);
var G__22746 = c__5548__auto___22744;
var G__22747 = cljs.core.count(c__5548__auto___22744);
var G__22748 = (0);
seq__22247_22727 = G__22745;
chunk__22248_22728 = G__22746;
count__22249_22729 = G__22747;
i__22250_22730 = G__22748;
continue;
} else {
var map__22260_22749 = cljs.core.first(seq__22247_22743__$1);
var map__22260_22750__$1 = cljs.core.__destructure_map(map__22260_22749);
var w_22751 = map__22260_22750__$1;
var msg_22752__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22260_22750__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_22753 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22260_22750__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_22754 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22260_22750__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_22755 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22260_22750__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_22755)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_22753),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_22754),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_22752__$1)].join(''));


var G__22756 = cljs.core.next(seq__22247_22743__$1);
var G__22757 = null;
var G__22758 = (0);
var G__22759 = (0);
seq__22247_22727 = G__22756;
chunk__22248_22728 = G__22757;
count__22249_22729 = G__22758;
i__22250_22730 = G__22759;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__22225_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__22225_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5023__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5023__auto__){
var and__5023__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5023__auto____$1){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__22272 = node_uri;
G__22272.setQuery(null);

G__22272.setPath(new$);

return G__22272;
})());
} else {
return and__5023__auto____$1;
}
} else {
return and__5023__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__22275){
var map__22276 = p__22275;
var map__22276__$1 = cljs.core.__destructure_map(map__22276);
var msg = map__22276__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22276__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22276__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__22277 = cljs.core.seq(updates);
var chunk__22279 = null;
var count__22280 = (0);
var i__22281 = (0);
while(true){
if((i__22281 < count__22280)){
var path = chunk__22279.cljs$core$IIndexed$_nth$arity$2(null,i__22281);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__22563_22760 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__22567_22761 = null;
var count__22568_22762 = (0);
var i__22569_22763 = (0);
while(true){
if((i__22569_22763 < count__22568_22762)){
var node_22764 = chunk__22567_22761.cljs$core$IIndexed$_nth$arity$2(null,i__22569_22763);
if(cljs.core.not(node_22764.shadow$old)){
var path_match_22765 = shadow.cljs.devtools.client.browser.match_paths(node_22764.getAttribute("href"),path);
if(cljs.core.truth_(path_match_22765)){
var new_link_22766 = (function (){var G__22595 = node_22764.cloneNode(true);
G__22595.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_22765),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__22595;
})();
(node_22764.shadow$old = true);

(new_link_22766.onload = ((function (seq__22563_22760,chunk__22567_22761,count__22568_22762,i__22569_22763,seq__22277,chunk__22279,count__22280,i__22281,new_link_22766,path_match_22765,node_22764,path,map__22276,map__22276__$1,msg,updates,reload_info){
return (function (e){
var seq__22596_22767 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__22598_22768 = null;
var count__22599_22769 = (0);
var i__22600_22770 = (0);
while(true){
if((i__22600_22770 < count__22599_22769)){
var map__22604_22771 = chunk__22598_22768.cljs$core$IIndexed$_nth$arity$2(null,i__22600_22770);
var map__22604_22772__$1 = cljs.core.__destructure_map(map__22604_22771);
var task_22773 = map__22604_22772__$1;
var fn_str_22774 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22604_22772__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_22775 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22604_22772__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_22776 = goog.getObjectByName(fn_str_22774,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_22775)].join(''));

(fn_obj_22776.cljs$core$IFn$_invoke$arity$2 ? fn_obj_22776.cljs$core$IFn$_invoke$arity$2(path,new_link_22766) : fn_obj_22776.call(null,path,new_link_22766));


var G__22777 = seq__22596_22767;
var G__22778 = chunk__22598_22768;
var G__22779 = count__22599_22769;
var G__22780 = (i__22600_22770 + (1));
seq__22596_22767 = G__22777;
chunk__22598_22768 = G__22778;
count__22599_22769 = G__22779;
i__22600_22770 = G__22780;
continue;
} else {
var temp__5823__auto___22781 = cljs.core.seq(seq__22596_22767);
if(temp__5823__auto___22781){
var seq__22596_22782__$1 = temp__5823__auto___22781;
if(cljs.core.chunked_seq_QMARK_(seq__22596_22782__$1)){
var c__5548__auto___22783 = cljs.core.chunk_first(seq__22596_22782__$1);
var G__22784 = cljs.core.chunk_rest(seq__22596_22782__$1);
var G__22785 = c__5548__auto___22783;
var G__22786 = cljs.core.count(c__5548__auto___22783);
var G__22787 = (0);
seq__22596_22767 = G__22784;
chunk__22598_22768 = G__22785;
count__22599_22769 = G__22786;
i__22600_22770 = G__22787;
continue;
} else {
var map__22605_22788 = cljs.core.first(seq__22596_22782__$1);
var map__22605_22789__$1 = cljs.core.__destructure_map(map__22605_22788);
var task_22790 = map__22605_22789__$1;
var fn_str_22791 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22605_22789__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_22792 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22605_22789__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_22793 = goog.getObjectByName(fn_str_22791,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_22792)].join(''));

(fn_obj_22793.cljs$core$IFn$_invoke$arity$2 ? fn_obj_22793.cljs$core$IFn$_invoke$arity$2(path,new_link_22766) : fn_obj_22793.call(null,path,new_link_22766));


var G__22794 = cljs.core.next(seq__22596_22782__$1);
var G__22795 = null;
var G__22796 = (0);
var G__22797 = (0);
seq__22596_22767 = G__22794;
chunk__22598_22768 = G__22795;
count__22599_22769 = G__22796;
i__22600_22770 = G__22797;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_22764);
});})(seq__22563_22760,chunk__22567_22761,count__22568_22762,i__22569_22763,seq__22277,chunk__22279,count__22280,i__22281,new_link_22766,path_match_22765,node_22764,path,map__22276,map__22276__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_22765], 0));

goog.dom.insertSiblingAfter(new_link_22766,node_22764);


var G__22798 = seq__22563_22760;
var G__22799 = chunk__22567_22761;
var G__22800 = count__22568_22762;
var G__22801 = (i__22569_22763 + (1));
seq__22563_22760 = G__22798;
chunk__22567_22761 = G__22799;
count__22568_22762 = G__22800;
i__22569_22763 = G__22801;
continue;
} else {
var G__22802 = seq__22563_22760;
var G__22803 = chunk__22567_22761;
var G__22804 = count__22568_22762;
var G__22805 = (i__22569_22763 + (1));
seq__22563_22760 = G__22802;
chunk__22567_22761 = G__22803;
count__22568_22762 = G__22804;
i__22569_22763 = G__22805;
continue;
}
} else {
var G__22806 = seq__22563_22760;
var G__22807 = chunk__22567_22761;
var G__22808 = count__22568_22762;
var G__22809 = (i__22569_22763 + (1));
seq__22563_22760 = G__22806;
chunk__22567_22761 = G__22807;
count__22568_22762 = G__22808;
i__22569_22763 = G__22809;
continue;
}
} else {
var temp__5823__auto___22810 = cljs.core.seq(seq__22563_22760);
if(temp__5823__auto___22810){
var seq__22563_22811__$1 = temp__5823__auto___22810;
if(cljs.core.chunked_seq_QMARK_(seq__22563_22811__$1)){
var c__5548__auto___22812 = cljs.core.chunk_first(seq__22563_22811__$1);
var G__22813 = cljs.core.chunk_rest(seq__22563_22811__$1);
var G__22814 = c__5548__auto___22812;
var G__22815 = cljs.core.count(c__5548__auto___22812);
var G__22816 = (0);
seq__22563_22760 = G__22813;
chunk__22567_22761 = G__22814;
count__22568_22762 = G__22815;
i__22569_22763 = G__22816;
continue;
} else {
var node_22817 = cljs.core.first(seq__22563_22811__$1);
if(cljs.core.not(node_22817.shadow$old)){
var path_match_22818 = shadow.cljs.devtools.client.browser.match_paths(node_22817.getAttribute("href"),path);
if(cljs.core.truth_(path_match_22818)){
var new_link_22819 = (function (){var G__22606 = node_22817.cloneNode(true);
G__22606.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_22818),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__22606;
})();
(node_22817.shadow$old = true);

(new_link_22819.onload = ((function (seq__22563_22760,chunk__22567_22761,count__22568_22762,i__22569_22763,seq__22277,chunk__22279,count__22280,i__22281,new_link_22819,path_match_22818,node_22817,seq__22563_22811__$1,temp__5823__auto___22810,path,map__22276,map__22276__$1,msg,updates,reload_info){
return (function (e){
var seq__22607_22820 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__22609_22821 = null;
var count__22610_22822 = (0);
var i__22611_22823 = (0);
while(true){
if((i__22611_22823 < count__22610_22822)){
var map__22615_22824 = chunk__22609_22821.cljs$core$IIndexed$_nth$arity$2(null,i__22611_22823);
var map__22615_22825__$1 = cljs.core.__destructure_map(map__22615_22824);
var task_22826 = map__22615_22825__$1;
var fn_str_22827 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22615_22825__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_22828 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22615_22825__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_22829 = goog.getObjectByName(fn_str_22827,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_22828)].join(''));

(fn_obj_22829.cljs$core$IFn$_invoke$arity$2 ? fn_obj_22829.cljs$core$IFn$_invoke$arity$2(path,new_link_22819) : fn_obj_22829.call(null,path,new_link_22819));


var G__22830 = seq__22607_22820;
var G__22831 = chunk__22609_22821;
var G__22832 = count__22610_22822;
var G__22833 = (i__22611_22823 + (1));
seq__22607_22820 = G__22830;
chunk__22609_22821 = G__22831;
count__22610_22822 = G__22832;
i__22611_22823 = G__22833;
continue;
} else {
var temp__5823__auto___22834__$1 = cljs.core.seq(seq__22607_22820);
if(temp__5823__auto___22834__$1){
var seq__22607_22835__$1 = temp__5823__auto___22834__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22607_22835__$1)){
var c__5548__auto___22836 = cljs.core.chunk_first(seq__22607_22835__$1);
var G__22837 = cljs.core.chunk_rest(seq__22607_22835__$1);
var G__22838 = c__5548__auto___22836;
var G__22839 = cljs.core.count(c__5548__auto___22836);
var G__22840 = (0);
seq__22607_22820 = G__22837;
chunk__22609_22821 = G__22838;
count__22610_22822 = G__22839;
i__22611_22823 = G__22840;
continue;
} else {
var map__22616_22841 = cljs.core.first(seq__22607_22835__$1);
var map__22616_22842__$1 = cljs.core.__destructure_map(map__22616_22841);
var task_22843 = map__22616_22842__$1;
var fn_str_22844 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22616_22842__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_22845 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22616_22842__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_22846 = goog.getObjectByName(fn_str_22844,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_22845)].join(''));

(fn_obj_22846.cljs$core$IFn$_invoke$arity$2 ? fn_obj_22846.cljs$core$IFn$_invoke$arity$2(path,new_link_22819) : fn_obj_22846.call(null,path,new_link_22819));


var G__22847 = cljs.core.next(seq__22607_22835__$1);
var G__22848 = null;
var G__22849 = (0);
var G__22850 = (0);
seq__22607_22820 = G__22847;
chunk__22609_22821 = G__22848;
count__22610_22822 = G__22849;
i__22611_22823 = G__22850;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_22817);
});})(seq__22563_22760,chunk__22567_22761,count__22568_22762,i__22569_22763,seq__22277,chunk__22279,count__22280,i__22281,new_link_22819,path_match_22818,node_22817,seq__22563_22811__$1,temp__5823__auto___22810,path,map__22276,map__22276__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_22818], 0));

goog.dom.insertSiblingAfter(new_link_22819,node_22817);


var G__22851 = cljs.core.next(seq__22563_22811__$1);
var G__22852 = null;
var G__22853 = (0);
var G__22854 = (0);
seq__22563_22760 = G__22851;
chunk__22567_22761 = G__22852;
count__22568_22762 = G__22853;
i__22569_22763 = G__22854;
continue;
} else {
var G__22855 = cljs.core.next(seq__22563_22811__$1);
var G__22856 = null;
var G__22857 = (0);
var G__22858 = (0);
seq__22563_22760 = G__22855;
chunk__22567_22761 = G__22856;
count__22568_22762 = G__22857;
i__22569_22763 = G__22858;
continue;
}
} else {
var G__22859 = cljs.core.next(seq__22563_22811__$1);
var G__22860 = null;
var G__22861 = (0);
var G__22862 = (0);
seq__22563_22760 = G__22859;
chunk__22567_22761 = G__22860;
count__22568_22762 = G__22861;
i__22569_22763 = G__22862;
continue;
}
}
} else {
}
}
break;
}


var G__22863 = seq__22277;
var G__22864 = chunk__22279;
var G__22865 = count__22280;
var G__22866 = (i__22281 + (1));
seq__22277 = G__22863;
chunk__22279 = G__22864;
count__22280 = G__22865;
i__22281 = G__22866;
continue;
} else {
var G__22867 = seq__22277;
var G__22868 = chunk__22279;
var G__22869 = count__22280;
var G__22870 = (i__22281 + (1));
seq__22277 = G__22867;
chunk__22279 = G__22868;
count__22280 = G__22869;
i__22281 = G__22870;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__22277);
if(temp__5823__auto__){
var seq__22277__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22277__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__22277__$1);
var G__22871 = cljs.core.chunk_rest(seq__22277__$1);
var G__22872 = c__5548__auto__;
var G__22873 = cljs.core.count(c__5548__auto__);
var G__22874 = (0);
seq__22277 = G__22871;
chunk__22279 = G__22872;
count__22280 = G__22873;
i__22281 = G__22874;
continue;
} else {
var path = cljs.core.first(seq__22277__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__22617_22875 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__22621_22876 = null;
var count__22622_22877 = (0);
var i__22623_22878 = (0);
while(true){
if((i__22623_22878 < count__22622_22877)){
var node_22879 = chunk__22621_22876.cljs$core$IIndexed$_nth$arity$2(null,i__22623_22878);
if(cljs.core.not(node_22879.shadow$old)){
var path_match_22880 = shadow.cljs.devtools.client.browser.match_paths(node_22879.getAttribute("href"),path);
if(cljs.core.truth_(path_match_22880)){
var new_link_22881 = (function (){var G__22649 = node_22879.cloneNode(true);
G__22649.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_22880),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__22649;
})();
(node_22879.shadow$old = true);

(new_link_22881.onload = ((function (seq__22617_22875,chunk__22621_22876,count__22622_22877,i__22623_22878,seq__22277,chunk__22279,count__22280,i__22281,new_link_22881,path_match_22880,node_22879,path,seq__22277__$1,temp__5823__auto__,map__22276,map__22276__$1,msg,updates,reload_info){
return (function (e){
var seq__22650_22882 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__22652_22883 = null;
var count__22653_22884 = (0);
var i__22654_22885 = (0);
while(true){
if((i__22654_22885 < count__22653_22884)){
var map__22658_22886 = chunk__22652_22883.cljs$core$IIndexed$_nth$arity$2(null,i__22654_22885);
var map__22658_22887__$1 = cljs.core.__destructure_map(map__22658_22886);
var task_22888 = map__22658_22887__$1;
var fn_str_22889 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22658_22887__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_22890 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22658_22887__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_22891 = goog.getObjectByName(fn_str_22889,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_22890)].join(''));

(fn_obj_22891.cljs$core$IFn$_invoke$arity$2 ? fn_obj_22891.cljs$core$IFn$_invoke$arity$2(path,new_link_22881) : fn_obj_22891.call(null,path,new_link_22881));


var G__22892 = seq__22650_22882;
var G__22893 = chunk__22652_22883;
var G__22894 = count__22653_22884;
var G__22895 = (i__22654_22885 + (1));
seq__22650_22882 = G__22892;
chunk__22652_22883 = G__22893;
count__22653_22884 = G__22894;
i__22654_22885 = G__22895;
continue;
} else {
var temp__5823__auto___22896__$1 = cljs.core.seq(seq__22650_22882);
if(temp__5823__auto___22896__$1){
var seq__22650_22897__$1 = temp__5823__auto___22896__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22650_22897__$1)){
var c__5548__auto___22898 = cljs.core.chunk_first(seq__22650_22897__$1);
var G__22899 = cljs.core.chunk_rest(seq__22650_22897__$1);
var G__22900 = c__5548__auto___22898;
var G__22901 = cljs.core.count(c__5548__auto___22898);
var G__22902 = (0);
seq__22650_22882 = G__22899;
chunk__22652_22883 = G__22900;
count__22653_22884 = G__22901;
i__22654_22885 = G__22902;
continue;
} else {
var map__22659_22903 = cljs.core.first(seq__22650_22897__$1);
var map__22659_22904__$1 = cljs.core.__destructure_map(map__22659_22903);
var task_22905 = map__22659_22904__$1;
var fn_str_22906 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22659_22904__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_22907 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22659_22904__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_22908 = goog.getObjectByName(fn_str_22906,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_22907)].join(''));

(fn_obj_22908.cljs$core$IFn$_invoke$arity$2 ? fn_obj_22908.cljs$core$IFn$_invoke$arity$2(path,new_link_22881) : fn_obj_22908.call(null,path,new_link_22881));


var G__22909 = cljs.core.next(seq__22650_22897__$1);
var G__22910 = null;
var G__22911 = (0);
var G__22912 = (0);
seq__22650_22882 = G__22909;
chunk__22652_22883 = G__22910;
count__22653_22884 = G__22911;
i__22654_22885 = G__22912;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_22879);
});})(seq__22617_22875,chunk__22621_22876,count__22622_22877,i__22623_22878,seq__22277,chunk__22279,count__22280,i__22281,new_link_22881,path_match_22880,node_22879,path,seq__22277__$1,temp__5823__auto__,map__22276,map__22276__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_22880], 0));

goog.dom.insertSiblingAfter(new_link_22881,node_22879);


var G__22913 = seq__22617_22875;
var G__22914 = chunk__22621_22876;
var G__22915 = count__22622_22877;
var G__22916 = (i__22623_22878 + (1));
seq__22617_22875 = G__22913;
chunk__22621_22876 = G__22914;
count__22622_22877 = G__22915;
i__22623_22878 = G__22916;
continue;
} else {
var G__22917 = seq__22617_22875;
var G__22918 = chunk__22621_22876;
var G__22919 = count__22622_22877;
var G__22920 = (i__22623_22878 + (1));
seq__22617_22875 = G__22917;
chunk__22621_22876 = G__22918;
count__22622_22877 = G__22919;
i__22623_22878 = G__22920;
continue;
}
} else {
var G__22921 = seq__22617_22875;
var G__22922 = chunk__22621_22876;
var G__22923 = count__22622_22877;
var G__22924 = (i__22623_22878 + (1));
seq__22617_22875 = G__22921;
chunk__22621_22876 = G__22922;
count__22622_22877 = G__22923;
i__22623_22878 = G__22924;
continue;
}
} else {
var temp__5823__auto___22925__$1 = cljs.core.seq(seq__22617_22875);
if(temp__5823__auto___22925__$1){
var seq__22617_22926__$1 = temp__5823__auto___22925__$1;
if(cljs.core.chunked_seq_QMARK_(seq__22617_22926__$1)){
var c__5548__auto___22927 = cljs.core.chunk_first(seq__22617_22926__$1);
var G__22928 = cljs.core.chunk_rest(seq__22617_22926__$1);
var G__22929 = c__5548__auto___22927;
var G__22930 = cljs.core.count(c__5548__auto___22927);
var G__22931 = (0);
seq__22617_22875 = G__22928;
chunk__22621_22876 = G__22929;
count__22622_22877 = G__22930;
i__22623_22878 = G__22931;
continue;
} else {
var node_22932 = cljs.core.first(seq__22617_22926__$1);
if(cljs.core.not(node_22932.shadow$old)){
var path_match_22933 = shadow.cljs.devtools.client.browser.match_paths(node_22932.getAttribute("href"),path);
if(cljs.core.truth_(path_match_22933)){
var new_link_22934 = (function (){var G__22660 = node_22932.cloneNode(true);
G__22660.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_22933),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__22660;
})();
(node_22932.shadow$old = true);

(new_link_22934.onload = ((function (seq__22617_22875,chunk__22621_22876,count__22622_22877,i__22623_22878,seq__22277,chunk__22279,count__22280,i__22281,new_link_22934,path_match_22933,node_22932,seq__22617_22926__$1,temp__5823__auto___22925__$1,path,seq__22277__$1,temp__5823__auto__,map__22276,map__22276__$1,msg,updates,reload_info){
return (function (e){
var seq__22661_22935 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__22663_22936 = null;
var count__22664_22937 = (0);
var i__22665_22938 = (0);
while(true){
if((i__22665_22938 < count__22664_22937)){
var map__22669_22939 = chunk__22663_22936.cljs$core$IIndexed$_nth$arity$2(null,i__22665_22938);
var map__22669_22940__$1 = cljs.core.__destructure_map(map__22669_22939);
var task_22941 = map__22669_22940__$1;
var fn_str_22942 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22669_22940__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_22943 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22669_22940__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_22944 = goog.getObjectByName(fn_str_22942,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_22943)].join(''));

(fn_obj_22944.cljs$core$IFn$_invoke$arity$2 ? fn_obj_22944.cljs$core$IFn$_invoke$arity$2(path,new_link_22934) : fn_obj_22944.call(null,path,new_link_22934));


var G__22945 = seq__22661_22935;
var G__22946 = chunk__22663_22936;
var G__22947 = count__22664_22937;
var G__22948 = (i__22665_22938 + (1));
seq__22661_22935 = G__22945;
chunk__22663_22936 = G__22946;
count__22664_22937 = G__22947;
i__22665_22938 = G__22948;
continue;
} else {
var temp__5823__auto___22949__$2 = cljs.core.seq(seq__22661_22935);
if(temp__5823__auto___22949__$2){
var seq__22661_22950__$1 = temp__5823__auto___22949__$2;
if(cljs.core.chunked_seq_QMARK_(seq__22661_22950__$1)){
var c__5548__auto___22951 = cljs.core.chunk_first(seq__22661_22950__$1);
var G__22952 = cljs.core.chunk_rest(seq__22661_22950__$1);
var G__22953 = c__5548__auto___22951;
var G__22954 = cljs.core.count(c__5548__auto___22951);
var G__22955 = (0);
seq__22661_22935 = G__22952;
chunk__22663_22936 = G__22953;
count__22664_22937 = G__22954;
i__22665_22938 = G__22955;
continue;
} else {
var map__22670_22956 = cljs.core.first(seq__22661_22950__$1);
var map__22670_22957__$1 = cljs.core.__destructure_map(map__22670_22956);
var task_22958 = map__22670_22957__$1;
var fn_str_22959 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22670_22957__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_22960 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22670_22957__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_22961 = goog.getObjectByName(fn_str_22959,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_22960)].join(''));

(fn_obj_22961.cljs$core$IFn$_invoke$arity$2 ? fn_obj_22961.cljs$core$IFn$_invoke$arity$2(path,new_link_22934) : fn_obj_22961.call(null,path,new_link_22934));


var G__22962 = cljs.core.next(seq__22661_22950__$1);
var G__22963 = null;
var G__22964 = (0);
var G__22965 = (0);
seq__22661_22935 = G__22962;
chunk__22663_22936 = G__22963;
count__22664_22937 = G__22964;
i__22665_22938 = G__22965;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_22932);
});})(seq__22617_22875,chunk__22621_22876,count__22622_22877,i__22623_22878,seq__22277,chunk__22279,count__22280,i__22281,new_link_22934,path_match_22933,node_22932,seq__22617_22926__$1,temp__5823__auto___22925__$1,path,seq__22277__$1,temp__5823__auto__,map__22276,map__22276__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_22933], 0));

goog.dom.insertSiblingAfter(new_link_22934,node_22932);


var G__22966 = cljs.core.next(seq__22617_22926__$1);
var G__22967 = null;
var G__22968 = (0);
var G__22969 = (0);
seq__22617_22875 = G__22966;
chunk__22621_22876 = G__22967;
count__22622_22877 = G__22968;
i__22623_22878 = G__22969;
continue;
} else {
var G__22970 = cljs.core.next(seq__22617_22926__$1);
var G__22971 = null;
var G__22972 = (0);
var G__22973 = (0);
seq__22617_22875 = G__22970;
chunk__22621_22876 = G__22971;
count__22622_22877 = G__22972;
i__22623_22878 = G__22973;
continue;
}
} else {
var G__22974 = cljs.core.next(seq__22617_22926__$1);
var G__22975 = null;
var G__22976 = (0);
var G__22977 = (0);
seq__22617_22875 = G__22974;
chunk__22621_22876 = G__22975;
count__22622_22877 = G__22976;
i__22623_22878 = G__22977;
continue;
}
}
} else {
}
}
break;
}


var G__22978 = cljs.core.next(seq__22277__$1);
var G__22979 = null;
var G__22980 = (0);
var G__22981 = (0);
seq__22277 = G__22978;
chunk__22279 = G__22979;
count__22280 = G__22980;
i__22281 = G__22981;
continue;
} else {
var G__22982 = cljs.core.next(seq__22277__$1);
var G__22983 = null;
var G__22984 = (0);
var G__22985 = (0);
seq__22277 = G__22982;
chunk__22279 = G__22983;
count__22280 = G__22984;
i__22281 = G__22985;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__22672 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__22672) : success.call(null,G__22672));
}catch (e22671){var e = e22671;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__22673,success,fail){
var map__22674 = p__22673;
var map__22674__$1 = cljs.core.__destructure_map(map__22674);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22674__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__22676 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__22676) : success.call(null,G__22676));
}catch (e22675){var e = e22675;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__22677,done,error){
var map__22678 = p__22677;
var map__22678__$1 = cljs.core.__destructure_map(map__22678);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22678__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__22679,done,error){
var map__22680 = p__22679;
var map__22680__$1 = cljs.core.__destructure_map(map__22680);
var msg = map__22680__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22680__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22680__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22680__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__22681){
var map__22682 = p__22681;
var map__22682__$1 = cljs.core.__destructure_map(map__22682);
var src = map__22682__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22682__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5023__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5023__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5023__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__22683 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__22683) : done.call(null,G__22683));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__22684){
var map__22685 = p__22684;
var map__22685__$1 = cljs.core.__destructure_map(map__22685);
var msg__$1 = map__22685__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22685__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e22686){var ex = e22686;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__22687){
var map__22688 = p__22687;
var map__22688__$1 = cljs.core.__destructure_map(map__22688);
var env = map__22688__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22688__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__22689){
var map__22690 = p__22689;
var map__22690__$1 = cljs.core.__destructure_map(map__22690);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22690__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22690__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__22691){
var map__22692 = p__22691;
var map__22692__$1 = cljs.core.__destructure_map(map__22692);
var svc = map__22692__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22692__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
