goog.provide('reagent.debug');
reagent.debug.has_console = (typeof console !== 'undefined');
reagent.debug.tracking = false;
if((typeof reagent !== 'undefined') && (typeof reagent.debug !== 'undefined') && (typeof reagent.debug.warnings !== 'undefined')){
} else {
reagent.debug.warnings = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
if((typeof reagent !== 'undefined') && (typeof reagent.debug !== 'undefined') && (typeof reagent.debug.track_console !== 'undefined')){
} else {
reagent.debug.track_console = (function (){var o = ({});
(o.warn = (function() { 
var G__15155__delegate = function (args){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(reagent.debug.warnings,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"warn","warn",-436710552)], null),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,args)], 0));
};
var G__15155 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__15157__i = 0, G__15157__a = new Array(arguments.length -  0);
while (G__15157__i < G__15157__a.length) {G__15157__a[G__15157__i] = arguments[G__15157__i + 0]; ++G__15157__i;}
  args = new cljs.core.IndexedSeq(G__15157__a,0,null);
} 
return G__15155__delegate.call(this,args);};
G__15155.cljs$lang$maxFixedArity = 0;
G__15155.cljs$lang$applyTo = (function (arglist__15158){
var args = cljs.core.seq(arglist__15158);
return G__15155__delegate(args);
});
G__15155.cljs$core$IFn$_invoke$arity$variadic = G__15155__delegate;
return G__15155;
})()
);

(o.error = (function() { 
var G__15160__delegate = function (args){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(reagent.debug.warnings,cljs.core.update_in,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032)], null),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,args)], 0));
};
var G__15160 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__15162__i = 0, G__15162__a = new Array(arguments.length -  0);
while (G__15162__i < G__15162__a.length) {G__15162__a[G__15162__i] = arguments[G__15162__i + 0]; ++G__15162__i;}
  args = new cljs.core.IndexedSeq(G__15162__a,0,null);
} 
return G__15160__delegate.call(this,args);};
G__15160.cljs$lang$maxFixedArity = 0;
G__15160.cljs$lang$applyTo = (function (arglist__15163){
var args = cljs.core.seq(arglist__15163);
return G__15160__delegate(args);
});
G__15160.cljs$core$IFn$_invoke$arity$variadic = G__15160__delegate;
return G__15160;
})()
);

return o;
})();
}
reagent.debug.track_warnings = (function reagent$debug$track_warnings(f){
(reagent.debug.tracking = true);

cljs.core.reset_BANG_(reagent.debug.warnings,null);

(f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));

var warns = cljs.core.deref(reagent.debug.warnings);
cljs.core.reset_BANG_(reagent.debug.warnings,null);

(reagent.debug.tracking = false);

return warns;
});

//# sourceMappingURL=reagent.debug.js.map
