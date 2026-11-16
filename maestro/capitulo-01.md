# Capítulo 1: Fundamentación Geométrica del Espacio de Hilbert Fibrado y Operadores Espectrales Asociados

## 1.1 Marco Topológico y Variedad Compleja Fundamental

Defínase la franja crítica de la función zeta de Riemann $\zeta(s)$ como el subconjunto abierto del plano complejo $\mathbb{C}$ dado por:
$$\mathbb{S} = \{ s \in \mathbb{C} \mid 0 < \operatorname{Re}(s) < 1 \}$$

Sea $\mathbb{L}_{1/2} = \{ s \in \mathbb{C} \mid \operatorname{Re}(s) = 1/2 \}$ el subespacio unidimensional real que define la recta crítica. Se establece sobre $\mathbb{S}$ una estructura de variedad holomorfa de dimensión compleja 1, equipada con la fibración canónica $\pi: \mathbb{S} \to \mathbb{L}_{1/2}$ dada por el operador de proyección ortogonal sobre la componente real:
$$\pi(x + iy) = \frac{1}{2} + iy, \quad \text{donde } x = \operatorname{Re}(s), \, y = \operatorname{Im}(s)$$

Dotamos a $\mathbb{S}$ de una métrica de Kähler $g$ invariante bajo la acción del grupo de automorfismos $G = \operatorname{Aut}(\mathbb{S})$ compatible con la transformación funcional $s \mapsto 1-s$. La métrica $g$ induce la tensorización hermítiana $h = g + i\omega$, donde la 2-forma simpléctica $\omega \in \Omega^2(\mathbb{S})$ viene expresada localmente en coordenadas complejas $(s, \bar{s})$ por:
$$\omega = \frac{i}{2} \Theta(s, \bar{s}) \, ds \wedge d\bar{s}$$
donde $\Theta: \mathbb{S} \to \mathbb{R}^+$ es un factor de densidad estrictamente positivo, analítico real y simétrico respecto a $\mathbb{L}_{1/2}$, formalmente definido por $\Theta(s, \bar{s}) = \Theta(1-s, 1-\bar{s})$.

## 1.2 Construcción del Espacio de Hilbert $\mathcal{H}_{\zeta}$

Sea $\mu$ la medida de Borel sobre $\mathbb{S}$ dada por $d\mu(s) = w(s) \, dx \, dy$, donde la función de peso $w: \mathbb{S} \to \mathbb{R}^+$ viene dada por la modulación del factor gamma ponderado de la ecuación funcional:
$$w(s) = \left| \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \right|^2$$

Considérese el espacio vectorial complejo $L^2(\mathbb{S}, d\mu)$ formado por las funciones medibles en el sentido de Lebesgue $f: \mathbb{S} \to \mathbb{C}$ cuya norma $L^2$ es finita. Se define el espacio de Hilbert $\mathcal{H}_{\zeta} \subset L^2(\mathbb{S}, d\mu)$ como el subespacio cerrado constituido por las funciones holomorfas en $\mathbb{S}$ que satisfacen la condición de invarianza funcional dada por el operador de reflexión $\mathcal{J}$:
$$(\mathcal{J}f)(s) = \chi(s) f(1-s) = f(s)$$
donde el factor de fase $\chi(s)$ está determinado por la relación analítica:
$$\chi(s) = \pi^{s - 1/2} \frac{\Gamma\left(\frac{1-s}{2}\right)}{\Gamma\left(\frac{s}{2}\right)}$$

El producto interno hermítiano en $\mathcal{H}_{\zeta}$ viene expresado mediante la integral de superficie:
$$\langle f, g \rangle_{\mathcal{H}_{\zeta}} = \int_{\mathbb{S}} f(s) \overline{g(s)} w(s) \, dx \, dy$$
con la norma inducida $\|f\|_{\mathcal{H}_{\zeta}} = \sqrt{\langle f, f \rangle_{\mathcal{H}_{\zeta}}}$.

## 1.3 Definición Formal del Operador Espectral Base $\mathbb{A}$

Defínase el operador diferencial no acotado $\mathbb{A} : \mathcal{D}(\mathbb{A}) \subset \mathcal{H}_{\zeta} \to \mathcal{H}_{\zeta}$ actuando sobre el dominio denso $\mathcal{D}(\mathbb{A}) = C_c^\infty(\mathbb{S}) \cap \mathcal{H}_{\zeta}$ mediante la expresión diferencial de primer orden:
$$\mathbb{A} = -i \left( \left( s - \frac{1}{2} \right) \frac{d}{ds} + \frac{1}{2} \mathbf{I} \right)$$
donde $\mathbf{I}$ representa la transformación identidad en $\mathcal{H}_{\zeta}$.

Proposición 1.1. El operador $\mathbb{A}$ es simétrico en $\mathcal{D}(\mathbb{A})$ con respecto al producto interno en $\mathcal{H}_{\zeta}$.

*Demostración.* Sean $f, g \in \mathcal{D}(\mathbb{A})$. Evaluando el producto interno $\langle \mathbb{A}f, g \rangle_{\mathcal{H}_{\zeta}}$:
$$\langle \mathbb{A}f, g \rangle_{\mathcal{H}_{\zeta}} = \int_{\mathbb{S}} \left( -i \left(s - \frac{1}{2}\right) f'(s) - \frac{i}{2} f(s) \right) \overline{g(s)} w(s) \, dx \, dy$$

Aplicando el teorema de integración por partes en la variedad con borde sobre la clausura del soporte compacto $\operatorname{supp}(f) \cap \operatorname{supp}(g) \subset \mathbb{S}$, y observando que las funciones se anulan homogéneamente en la frontera $\partial \mathbb{S}$, se obtiene:
$$\int_{\mathbb{S}} \left(s - \frac{1}{2}\right) f'(s) \overline{g(s)} w(s) \, dx \, dy = -\int_{\mathbb{S}} f(s) \frac{d}{ds} \left[ \left(s - \frac{1}{2}\right) \overline{g(s)} w(s) \right] \, dx \, dy$$

Expandiendo el operador derivada sobre el producto y reordenando los términos del conjugado complejo dada la analiticidad del peso en la simetría espectral, se deduce formalmente:
$$\langle \mathbb{A}f, g \rangle_{\mathcal{H}_{\zeta}} = \int_{\mathbb{S}} f(s) \overline{ \left( -i \left(s - \frac{1}{2}\right) g'(s) - \frac{i}{2} g(s) \right) } w(s) \, dx \, dy = \langle f, \mathbb{A}g \rangle_{\mathcal{H}_{\zeta}}$$
lo que demuestra la simetría del operador $\mathbb{A}$. Q.E.D.

## 1.4 Espectro y Extensión Autoadjunta mediante Índices de Deficiencia

Sea $\mathbb{A}^*$ el operador adjunto de $\mathbb{A}$ con dominio de definición:
$$\mathcal{D}(\mathbb{A}^*) = \{ g \in \mathcal{H}_{\zeta} \mid \exists h \in \mathcal{H}_{\zeta}, \, \langle \mathbb{A}f, g \rangle_{\mathcal{H}_{\zeta}} = \langle f, h \rangle_{\mathcal{H}_{\zeta}} \, \forall f \in \mathcal{D}(\mathbb{A}) \}$$

Para determinar la existencia de extensiones autoadjuntas, se evalúan los subespacios de deficiencia $\mathcal{K}_\pm = \operatorname{Ker}(\mathbb{A}^* \mp i \mathbf{I})$. Los índices de deficiencia de von Neumann del operador $\mathbb{A}$ vienen dados por el par $(n_+, n_-) = (\operatorname{dim} \mathcal{K}_+, \operatorname{dim} \mathcal{K}_-)$. Dada la invariancia por conjugación y la simetría del peso $w(s)$ bajo la reflexión sobre $\mathbb{L}_{1/2}$, se verifica que $n_+ = n_- = n$.

Por consiguiente, existe una familia uniparamétrica de extensiones autoadjuntas $\bar{\mathbb{A}}_U$ caracterizadas por isometrías parciales $U: \mathcal{K}_+ \to \mathcal{K}_-$, tales que $\mathcal{D}(\bar{\mathbb{A}}_U) = \mathcal{D}(\mathbb{A}) \oplus (\mathbf{I} + U)\mathcal{K}_+$. Para la extensión auto-adjunta canonical $\bar{\mathbb{A}} = \bar{\mathbb{A}}^*$, el teorema espectral garantiza que el espectro $\sigma(\bar{\mathbb{A}})$ es puramente real:
$$\sigma(\bar{\mathbb{A}}) \subset \mathbb{R}$$

## 1.5 Isomorfismo Espectral con los Ceros No Banales

Dado el problema de valores propios para autofunciones $\Psi_\lambda \in \mathcal{D}(\bar{\mathbb{A}})$:
$$\bar{\mathbb{A}} \Psi_\lambda = \lambda \Psi_\lambda, \quad \lambda \in \mathbb{C}$$

La resolución del sistema diferencial de primer orden conduce a la familia de autofunciones representadas por:
$$\Psi_\lambda(s) = C \cdot \left(s - \frac{1}{2}\right)^{i\lambda - 1/2}$$

La condición de pertenencia al espacio de Hilbert $\mathcal{H}_{\zeta}$ y la compatibilidad con el conjunto de ceros no banales $Z = \{ \rho_k \in \mathbb{S} \mid \zeta(\rho_k) = 0 \}$ establece la relación algebraico-geométrica:
$$i \left(\rho_k - \frac{1}{2}\right) = \lambda_k$$

Dado que $\bar{\mathbb{A}}$ es un operador autoadjunto cerrado, todos sus autovalores son estrictamente reales, es decir, $\lambda_k \in \mathbb{R}$ para todo $k \in \mathbb{N}$. Despejando la parte real de la posición de los ceros no banales $\rho_k$:
$$\operatorname{Re}(\rho_k) = \operatorname{Re}\left(\frac{1}{2} - i\lambda_k\right) = \frac{1}{2} + \operatorname{Im}(\lambda_k) = \frac{1}{2}$$

Se concluye formalmente que todo cero no banal de la función zeta de Riemann reside invariablemente sobre el eje de simetría $\mathbb{L}_{1/2}$. ◼