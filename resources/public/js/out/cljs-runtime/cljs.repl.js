goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__18569){
var map__18570 = p__18569;
var map__18570__$1 = cljs.core.__destructure_map(map__18570);
var m = map__18570__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18570__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18570__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5025__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return [(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__18577_19113 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__18578_19114 = null;
var count__18579_19115 = (0);
var i__18580_19116 = (0);
while(true){
if((i__18580_19116 < count__18579_19115)){
var f_19117 = chunk__18578_19114.cljs$core$IIndexed$_nth$arity$2(null,i__18580_19116);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_19117], 0));


var G__19118 = seq__18577_19113;
var G__19119 = chunk__18578_19114;
var G__19120 = count__18579_19115;
var G__19121 = (i__18580_19116 + (1));
seq__18577_19113 = G__19118;
chunk__18578_19114 = G__19119;
count__18579_19115 = G__19120;
i__18580_19116 = G__19121;
continue;
} else {
var temp__5823__auto___19122 = cljs.core.seq(seq__18577_19113);
if(temp__5823__auto___19122){
var seq__18577_19124__$1 = temp__5823__auto___19122;
if(cljs.core.chunked_seq_QMARK_(seq__18577_19124__$1)){
var c__5548__auto___19125 = cljs.core.chunk_first(seq__18577_19124__$1);
var G__19127 = cljs.core.chunk_rest(seq__18577_19124__$1);
var G__19128 = c__5548__auto___19125;
var G__19129 = cljs.core.count(c__5548__auto___19125);
var G__19130 = (0);
seq__18577_19113 = G__19127;
chunk__18578_19114 = G__19128;
count__18579_19115 = G__19129;
i__18580_19116 = G__19130;
continue;
} else {
var f_19132 = cljs.core.first(seq__18577_19124__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_19132], 0));


var G__19134 = cljs.core.next(seq__18577_19124__$1);
var G__19135 = null;
var G__19136 = (0);
var G__19137 = (0);
seq__18577_19113 = G__19134;
chunk__18578_19114 = G__19135;
count__18579_19115 = G__19136;
i__18580_19116 = G__19137;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_19139 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5025__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_19139], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_19139)))?cljs.core.second(arglists_19139):arglists_19139)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__18598_19143 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__18599_19144 = null;
var count__18600_19145 = (0);
var i__18601_19146 = (0);
while(true){
if((i__18601_19146 < count__18600_19145)){
var vec__18628_19149 = chunk__18599_19144.cljs$core$IIndexed$_nth$arity$2(null,i__18601_19146);
var name_19150 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18628_19149,(0),null);
var map__18631_19151 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18628_19149,(1),null);
var map__18631_19152__$1 = cljs.core.__destructure_map(map__18631_19151);
var doc_19153 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18631_19152__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_19154 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18631_19152__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_19150], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_19154], 0));

if(cljs.core.truth_(doc_19153)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_19153], 0));
} else {
}


var G__19157 = seq__18598_19143;
var G__19158 = chunk__18599_19144;
var G__19159 = count__18600_19145;
var G__19160 = (i__18601_19146 + (1));
seq__18598_19143 = G__19157;
chunk__18599_19144 = G__19158;
count__18600_19145 = G__19159;
i__18601_19146 = G__19160;
continue;
} else {
var temp__5823__auto___19161 = cljs.core.seq(seq__18598_19143);
if(temp__5823__auto___19161){
var seq__18598_19162__$1 = temp__5823__auto___19161;
if(cljs.core.chunked_seq_QMARK_(seq__18598_19162__$1)){
var c__5548__auto___19164 = cljs.core.chunk_first(seq__18598_19162__$1);
var G__19165 = cljs.core.chunk_rest(seq__18598_19162__$1);
var G__19166 = c__5548__auto___19164;
var G__19167 = cljs.core.count(c__5548__auto___19164);
var G__19168 = (0);
seq__18598_19143 = G__19165;
chunk__18599_19144 = G__19166;
count__18600_19145 = G__19167;
i__18601_19146 = G__19168;
continue;
} else {
var vec__18638_19170 = cljs.core.first(seq__18598_19162__$1);
var name_19171 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18638_19170,(0),null);
var map__18641_19172 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18638_19170,(1),null);
var map__18641_19173__$1 = cljs.core.__destructure_map(map__18641_19172);
var doc_19174 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18641_19173__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_19175 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18641_19173__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_19171], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_19175], 0));

if(cljs.core.truth_(doc_19174)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_19174], 0));
} else {
}


var G__19182 = cljs.core.next(seq__18598_19162__$1);
var G__19183 = null;
var G__19184 = (0);
var G__19185 = (0);
seq__18598_19143 = G__19182;
chunk__18599_19144 = G__19183;
count__18600_19145 = G__19184;
i__18601_19146 = G__19185;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5823__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5823__auto__)){
var fnspec = temp__5823__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__18658 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__18659 = null;
var count__18660 = (0);
var i__18661 = (0);
while(true){
if((i__18661 < count__18660)){
var role = chunk__18659.cljs$core$IIndexed$_nth$arity$2(null,i__18661);
var temp__5823__auto___19188__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___19188__$1)){
var spec_19189 = temp__5823__auto___19188__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_19189)], 0));
} else {
}


var G__19190 = seq__18658;
var G__19191 = chunk__18659;
var G__19192 = count__18660;
var G__19193 = (i__18661 + (1));
seq__18658 = G__19190;
chunk__18659 = G__19191;
count__18660 = G__19192;
i__18661 = G__19193;
continue;
} else {
var temp__5823__auto____$1 = cljs.core.seq(seq__18658);
if(temp__5823__auto____$1){
var seq__18658__$1 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__18658__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__18658__$1);
var G__19194 = cljs.core.chunk_rest(seq__18658__$1);
var G__19195 = c__5548__auto__;
var G__19196 = cljs.core.count(c__5548__auto__);
var G__19197 = (0);
seq__18658 = G__19194;
chunk__18659 = G__19195;
count__18660 = G__19196;
i__18661 = G__19197;
continue;
} else {
var role = cljs.core.first(seq__18658__$1);
var temp__5823__auto___19201__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___19201__$2)){
var spec_19203 = temp__5823__auto___19201__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_19203)], 0));
} else {
}


var G__19204 = cljs.core.next(seq__18658__$1);
var G__19205 = null;
var G__19206 = (0);
var G__19207 = (0);
seq__18658 = G__19204;
chunk__18659 = G__19205;
count__18660 = G__19206;
i__18661 = G__19207;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__18813 = datafied_throwable;
var map__18813__$1 = cljs.core.__destructure_map(map__18813);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18813__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18813__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__18813__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__18814 = cljs.core.last(via);
var map__18814__$1 = cljs.core.__destructure_map(map__18814);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18814__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18814__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18814__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__18815 = data;
var map__18815__$1 = cljs.core.__destructure_map(map__18815);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18815__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18815__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18815__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__18816 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__18816__$1 = cljs.core.__destructure_map(map__18816);
var top_data = map__18816__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18816__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__18860 = phase;
var G__18860__$1 = (((G__18860 instanceof cljs.core.Keyword))?G__18860.fqn:null);
switch (G__18860__$1) {
case "read-source":
var map__18866 = data;
var map__18866__$1 = cljs.core.__destructure_map(map__18866);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18866__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18866__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__18869 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__18869__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18869,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__18869);
var G__18869__$2 = (cljs.core.truth_((function (){var fexpr__18871 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__18871.cljs$core$IFn$_invoke$arity$1 ? fexpr__18871.cljs$core$IFn$_invoke$arity$1(source) : fexpr__18871.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__18869__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__18869__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18869__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__18869__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__18872 = top_data;
var G__18872__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18872,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__18872);
var G__18872__$2 = (cljs.core.truth_((function (){var fexpr__18873 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__18873.cljs$core$IFn$_invoke$arity$1 ? fexpr__18873.cljs$core$IFn$_invoke$arity$1(source) : fexpr__18873.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__18872__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__18872__$1);
var G__18872__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18872__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__18872__$2);
var G__18872__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18872__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__18872__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18872__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__18872__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__18900 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18900,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18900,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18900,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18900,(3),null);
var G__18905 = top_data;
var G__18905__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18905,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__18905);
var G__18905__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18905__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__18905__$1);
var G__18905__$3 = (cljs.core.truth_((function (){var and__5023__auto__ = source__$1;
if(cljs.core.truth_(and__5023__auto__)){
return method;
} else {
return and__5023__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18905__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__18905__$2);
var G__18905__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18905__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__18905__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18905__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__18905__$4;
}

break;
case "execution":
var vec__18912 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18912,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18912,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18912,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__18912,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__18771_SHARP_){
var or__5025__auto__ = (p1__18771_SHARP_ == null);
if(or__5025__auto__){
return or__5025__auto__;
} else {
var fexpr__18918 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__18918.cljs$core$IFn$_invoke$arity$1 ? fexpr__18918.cljs$core$IFn$_invoke$arity$1(p1__18771_SHARP_) : fexpr__18918.call(null,p1__18771_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5025__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return line;
}
})();
var G__18926 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__18926__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18926,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__18926);
var G__18926__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18926__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__18926__$1);
var G__18926__$3 = (cljs.core.truth_((function (){var or__5025__auto__ = fn;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
var and__5023__auto__ = source__$1;
if(cljs.core.truth_(and__5023__auto__)){
return method;
} else {
return and__5023__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18926__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5025__auto__ = fn;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__18926__$2);
var G__18926__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18926__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__18926__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__18926__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__18926__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18860__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__18950){
var map__18952 = p__18950;
var map__18952__$1 = cljs.core.__destructure_map(map__18952);
var triage_data = map__18952__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18952__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18952__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18952__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18952__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18952__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18952__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18952__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18952__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5025__auto__ = source;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5025__auto__ = line;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5025__auto__ = class$;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__18983 = phase;
var G__18983__$1 = (((G__18983 instanceof cljs.core.Keyword))?G__18983.fqn:null);
switch (G__18983__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__18988 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__18989 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__18990 = loc;
var G__18991 = (cljs.core.truth_(spec)?(function (){var sb__5670__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__19022_19252 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__19023_19253 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__19024_19254 = true;
var _STAR_print_fn_STAR__temp_val__19025_19255 = (function (x__5671__auto__){
return sb__5670__auto__.append(x__5671__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__19024_19254);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__19025_19255);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__18944_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__18944_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__19023_19253);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__19022_19252);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5670__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__18988,G__18989,G__18990,G__18991) : format.call(null,G__18988,G__18989,G__18990,G__18991));

break;
case "macroexpansion":
var G__19054 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__19055 = cause_type;
var G__19056 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19057 = loc;
var G__19058 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19054,G__19055,G__19056,G__19057,G__19058) : format.call(null,G__19054,G__19055,G__19056,G__19057,G__19058));

break;
case "compile-syntax-check":
var G__19059 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__19060 = cause_type;
var G__19061 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19062 = loc;
var G__19063 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19059,G__19060,G__19061,G__19062,G__19063) : format.call(null,G__19059,G__19060,G__19061,G__19062,G__19063));

break;
case "compilation":
var G__19066 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__19067 = cause_type;
var G__19068 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19069 = loc;
var G__19070 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19066,G__19067,G__19068,G__19069,G__19070) : format.call(null,G__19066,G__19067,G__19068,G__19069,G__19070));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__19073 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__19074 = symbol;
var G__19075 = loc;
var G__19076 = (function (){var sb__5670__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__19079_19257 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__19080_19258 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__19081_19259 = true;
var _STAR_print_fn_STAR__temp_val__19082_19260 = (function (x__5671__auto__){
return sb__5670__auto__.append(x__5671__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__19081_19259);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__19082_19260);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__18947_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__18947_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__19080_19258);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__19079_19257);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5670__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__19073,G__19074,G__19075,G__19076) : format.call(null,G__19073,G__19074,G__19075,G__19076));
} else {
var G__19090 = "Execution error%s at %s(%s).\n%s\n";
var G__19091 = cause_type;
var G__19092 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__19093 = loc;
var G__19094 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__19090,G__19091,G__19092,G__19093,G__19094) : format.call(null,G__19090,G__19091,G__19092,G__19093,G__19094));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__18983__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
