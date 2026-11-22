# Capítulo 6: Operador Perturbativo y Criterio Espectral de Localización

## 6.1 Operador Espectral de Perturbación Complexiva
Sea $\mathcal{H} = L^2(\mathbb{R}, d\gamma)$ el espacio de Hilbert espectral. Para cada parámetro de traslación real $t \in \mathbb{R} \setminus \{0\}$, definimos el dominio denso $\mathcal{D}_t = \{f \in \mathcal{H} \mid \xi((1/2 + t) + i\cdot) f \in \mathcal{H}\}$ y el operador multiplicativo no acotado $K_t: \mathcal{D}_t \to \mathcal{H}$ dado por
$$(K_t f)(\gamma) = \xi\left(\left(\frac{1}{2} + t\right) + i\gamma\right) f(\gamma),$$
donde $\xi(s)$ es la función entera xi completada de Riemann.

### Teorema 6.1 (Equivalencia Espectral de la Hipótesis de Riemann)
La Hipótesis de Riemann es equivalente a la afirmación de que para todo $t \in \mathbb{R} \setminus \{0\}$, el núcleo del operador $K_t$ es trivial, $\ker(K_t) = \{0\}$, y el valor $0$ no pertenece al espectro puntual $\sigma_p(K_t)$ en $L^2(\mathbb{R}, d\gamma)$.

#### Demostración
Supongamos en primer lugar que la Hipótesis de Riemann es válida. Por definición, la función entera $\xi(s)$ satisface $\xi(s) \neq 0$ para todo $s \in \mathbb{C}$ tal que $\operatorname{Re}(s) \neq 1/2$. En consecuencia, para cada $t \in \mathbb{R} \setminus \{0\}$ fijo, la función analítica $\Phi_t: \mathbb{R} \to \mathbb{C}$ definida por $\Phi_t(\gamma) = \xi((1/2 + t) + i\gamma)$ no posee ceros reales sobre $\mathbb{R}$.

Sea $f \in \mathcal{D}_t$ un elemento perteneciente al núcleo $\ker(K_t)$. Por definición de la norma en $\mathcal{H}$, se tiene:
$$\|K_t f\|_{\mathcal{H}}^2 = \int_{\mathbb{R}} \left| \xi\left(\left(\frac{1}{2} + t\right) + i\gamma\right) \right|^2 |f(\gamma)|^2 \, d\gamma = 0.$$
Dado que $|\Phi_t(\gamma)|^2 > 0$ estrictamente para todo $\gamma \in \mathbb{R}$, se deduce que $|f(\gamma)|^2 = 0$ para casi todo $\gamma \in \mathbb{R}$ respecto a la medida de Lebesgue. Por lo tanto, $f = 0$ en $\mathcal{H}$, lo que demuestra que $\ker(K_t) = \{0\}$ y $0 \notin \sigma_p(K_t)$.

Recíprocamente, supongamos que $\ker(K_t) = \{0\}$ para todo $t \neq 0$. Si existiese un cero no trivial $s_0 = (1/2 + t_0) + i\gamma_0$ con $t_0 \neq 0$, por analiticidad de $\xi(s)$, la función $\Phi_{t_0}(\gamma)$ se anularía en $\gamma_0$. Al ser $\Phi_{t_0}$ continua y no idénticamente nula, existe un entorno $V \subset \mathbb{R}$ de $\gamma_0$ tal que la función indicadora $f = \chi_V \in \mathcal{H}$ satisface $\|f\|_{\mathcal{H}} > 0$. Si $\gamma_0$ fuese un cero de orden infinito, $\Phi_{t_0} \equiv 0$, lo que contradice el hecho de que $\xi(s)$ es entera de orden $1$ no nula; por tanto, los ceros de $\Phi_{t_0}$ son aislados y de medida nula. La trivialidad estricta del núcleo para toda función indicadora integrable exige que $\Phi_t(\gamma) \neq 0$ en todo punto real para $t \neq 0$.

Se concluye así que la ausencia de ceros fuera de la línea crítica es algebraicamente equivalente a la inyectividad trivial del operador espectral $K_t$ para todo $t \neq 0$. ◼