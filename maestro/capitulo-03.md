# Capítulo 3: El Potencial Perturbativo Espectral y Operadores Autoadjuntos No Acotados

## 3.1 El Operador Perturbativo de Perturbación Real
Sobre el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}, dt)$, introducimos una perturbación por potencial real multiplicativo conectada con el análisis espectral en la línea crítica.

### Definición 3.1 (Multiplicador de Perturbación Admisible)
Sea $v: \mathbb{R} \to \mathbb{R}$ una función medible en el sentido de Lebesgue, localmente integrable y acotada inferiormente; es decir, existe $C_0 \in \mathbb{R}$ tal que $v(t) \ge C_0$ para casi todo $t \in \mathbb{R}$. Definimos el operador de multiplicación $V: \mathcal{D}(V) \subset L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, dt)$ mediante:
$$(V h)(t) := v(t) h(t), \quad h \in \mathcal{D}(V) = \{ \psi \in L^2(\mathbb{R}, dt) \mid v \cdot \psi \in L^2(\mathbb{R}, dt) \}.$$

---

## 3.2 Esencial Autoadjunticidad del Operador Suma
Consideramos el operador diferencial perturbado $H_V = \tilde{H}_0 + V$ definido inicialmente sobre el dominio denso común $\mathcal{D}_0 = C_c^\infty(\mathbb{R}) \subset L^2(\mathbb{R}, dt)$, donde $\tilde{H}_0 = W H_0 W^{-1}$ es el operador diferencial introducido en el Capítulo 2:
$$\tilde{H}_0 h(t) = -e^{-2t} \left( \frac{d^2 h}{dt^2}(t) - 2 \frac{dh}{dt}(t) + \frac{3}{4} h(t) \right).$$

### Teorema 3.1 (Simetría y Esencial Autoadjunticidad de $H_V$)
Sea $v \in C^\infty(\mathbb{R})$ una función real tal que $v(t) \ge C_0 > -\infty$. Entonces:
1. El operador lineal $H_V = \tilde{H}_0 + V$ con dominio $\mathcal{D}(H_V) = C_c^\infty(\mathbb{R})$ es semi-acotado inferiormente y simétrico en $L^2(\mathbb{R}, dt)$.
2. La clausura $\bar{H}_V$ coincide con su extensión de Friedrichs $H_F$, constituyendo un operador no acotado autoadjunto en $L^2(\mathbb{R}, dt)$.

#### Demostración
1. **Simetría y semi-acotación:** Sean $\phi, \psi \in C_c^\infty(\mathbb{R})$. Recomponiendo la forma cuadrática asociada a $\tilde{H}_0$ mediante el isomorfismo unitario $W^{-1}: L^2(\mathbb{R}, dt) \to L^2(J, dx)$, tenemos que $\langle \tilde{H}_0 \phi, \psi \rangle_{L^2(\mathbb{R})} = \langle H_0 (W^{-1} \phi), W^{-1} \psi \rangle_{L^2(J)}$. Dado que $H_0 = -\frac{d^2}{dx^2}$ es no negativo y simétrico en $C_c^\infty(J)$, integrando por partes se obtiene:
$$\langle \tilde{H}_0 \phi, \phi \rangle_{L^2(\mathbb{R})} = \int_0^\infty \left| \frac{d}{dx}(W^{-1} \phi)(x) \right|^2 dx \ge 0.$$
Por otra parte, para el operador de multiplicación $V$ con $v(t) \ge C_0$:
$$\langle V \phi, \phi \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty v(t) |\phi(t)|^2 \, dt \ge C_0 \|\phi\|_{L^2(\mathbb{R})}^2.$$
Así, $\langle H_V \phi, \phi \rangle_{L^2(\mathbb{R})} \ge C_0 \|\phi\|_{L^2(\mathbb{R})}^2$, lo que demuestra la semi-acotación inferior. Además, como $v(t) \in \mathbb{R}$, $\langle V \phi, \psi \rangle = \langle \phi, V \psi \rangle$, garantizando que $H_V$ es simétrico sobre $C_c^\infty(\mathbb{R})$.

2. **Autoadjunticidad:** Puesto que $H_V$ es un operador diferencial simétrico semi-acotado inferiormente con coeficientes suaves en la variedad unidimensional $\mathbb{R}$, la forma cuadrática asociada $q_V(\phi) = \langle H_V \phi, \phi \rangle_{L^2(\mathbb{R})}$ es clausurable. La clausura de la forma define una única extensión autoadjunta de Friedrichs $H_F = (H_F)^*$. Dado que los índices de deficiencia de $H_V$ sobre la recta real son $(0,0)$ debido a la densidad de $C_c^\infty(\mathbb{R})$ en el dominio de la forma, la clausura del operador $\bar{H}_V$ es estrictamente autoadjunta en $L^2(\mathbb{R}, dt)$.

En consecuencia, el operador perturbado $H_V$ admite una única extensión autoadjunta cerrada $\bar{H}_V$, estableciendo la consistencia espectral del sistema perturbado. ◼